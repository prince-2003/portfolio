import type { ProjectDiagram } from "@/types";

// Sources (backend = cuhomes-backend, frontend = cuHomes-frontend monorepo):
//   CLIENTS   - frontend/apps/storefront (Next.js route handlers via lib/api/route-handler-helpers.ts,
//               lib/providers/socket-provider.tsx, app/api/revalidate/route.ts),
//               frontend/apps/mobile (Expo; lib/api/client.ts, app/checkout/payment.tsx with the Telr RN SDK,
//               components/providers/notification-provider.tsx), frontend/apps/vendor-admin-portal and the
//               standalone cuHomes-vendor- repo (Next.js route handlers under app/api, bulk-import-dialog.tsx)
//   API       - backend/src/index.ts (Express + clerkMiddleware), checkout/checkoutService.ts,
//               checkout/routingEngine.ts (fewest boxes, then shortest distance),
//               checkout/pricingCalculator.ts + checkoutRepo.ts (per-country DynamicTaxConfig, expr-eval),
//               shipping/providers/AramexShippingProvider.ts, checkout/telrService.ts,
//               webhooks/route.ts + webhookService.ts (Telr payments, Aramex milestones),
//               bulkImport/bulkImportController.ts, utils/s3Presigner.ts, shipment/shipmentRepo.ts (book_shipment enqueue)
//   REALTIME  - backend/src/socketService.ts, socket/socketServer.ts (LISTEN user_notification + socket_event),
//               socket/socketEventRepo.ts (unacknowledged_events replay / ack)
//   QUEUE     - backend/src/db/applySchema.sql + migrations/1717830000000_initial-schema.sql
//               (notify_new_job AFTER INSERT trigger), worker/workerRepo.ts (FOR UPDATE SKIP LOCKED claim,
//               retry with backoff), worker/workerEngine.ts (concurrency + retries), worker/recovery.ts (zombie jobs)
//   WORKERS   - backend/src/worker.ts (general; LISTEN new_job, 5 s poll, advisory-locked maintenance),
//               shipmentWorker.ts (book_shipment + process_refund only), paymentWorker.ts +
//               worker/paymentWorkerEngine.ts + worker/reconciliationHandler.ts (stale Telr payments),
//               worker/jobHandlers.ts, bulkImport/bulkImportService.ts (ExcelJS, row schema, image fetch, plan limits),
//               services/pdf/pdfService.ts (Gotenberg), notifications/pushNotificationService.ts (Expo), utils/revalidate.ts
//   SDK       - backend/shipping-sdk/src (sdk.ts carrier registry, core/soap-transport.ts, utils/retry.ts,
//               carriers/aramex), backend/src/shipping/shippingClient.ts + shippingService.ts
//   DEPLOY    - backend/docker-compose.yml, Dockerfile (api, socket, worker, payment-worker, shipment-worker, gotenberg)
export const cuHomesDiagram: ProjectDiagram = {
  caption:
    "Three clients share one Express API, while a Socket.io service and three workers run as separate containers on the same Postgres. The part worth noticing is that the job queue is Postgres itself: an insert trigger fires NOTIFY to wake the workers, each worker claims a row with FOR UPDATE SKIP LOCKED, and shipment bookings and refunds get their own worker so a heavy catalogue import can never hold them up.",
  source: `flowchart LR
  subgraph cl["CLIENTS"]
    store["Storefront<br/>Next.js"]
    mobile["Mobile app<br/>Expo React Native"]
    portal["Vendor + admin portal<br/>Next.js"]
  end

  subgraph ap["API CONTAINER"]
    api["REST API<br/>Express + Clerk auth"]
    checkout["Checkout + orders<br/>quote, then place order"]
    routing["Warehouse routing<br/>fewest boxes, then distance"]
    tax["Tax engine<br/>per-country admin formulas"]
    hooks["Webhook handlers<br/>Telr + Aramex"]
  end

  subgraph rtg["REALTIME CONTAINER"]
    rt["Socket.io service<br/>user + role rooms"]
  end

  subgraph qg["POSTGRES JOB QUEUE"]
    jobs[("background_jobs<br/>typed rows, retries")]:::key
    trig["Insert trigger<br/>pg_notify new_job"]:::key
    claim["Claim next job<br/>FOR UPDATE SKIP LOCKED"]:::key
    zombie["Zombie recovery<br/>stuck over 10 min"]:::key
  end

  subgraph wk["WORKER CONTAINERS"]
    general["General worker<br/>concurrent job handlers"]
    ship["Shipment worker<br/>bookings + refunds only"]
    pay["Payment worker<br/>stale-payment reconcile"]
    pdf["Gotenberg<br/>HTML to PDF"]
  end

  subgraph dt["DATA"]
    pg[("Postgres<br/>orders, catalogue, stock")]:::store
    unacked[("Unacked events<br/>replay on reconnect")]:::store
  end

  subgraph sd["SHIPPING SDK"]
    sdk["Multi-carrier SDK<br/>SOAP transport + retry"]
  end

  subgraph pt["PARTNERS"]
    telr["Telr payments"]:::ext
    aramex["Aramex SOAP"]:::ext
    s3[("S3 storage<br/>imports, images, PDFs")]:::ext
    clerk["Clerk auth"]:::ext
    expo["Expo push"]:::ext
  end

  store -->|"route handlers"| api
  portal -->|"route handlers"| api
  mobile -->|"REST"| api
  mobile -->|"in-app SDK"| telr
  portal -->|"presigned XLSX upload"| s3
  store -.->|"Socket.io"| rt
  portal -.->|"Socket.io"| rt

  api -->|"verify session"| clerk
  api --> checkout
  checkout --> routing
  checkout --> tax
  routing -->|"rate per origin"| sdk
  checkout -->|"create session"| telr
  checkout -->|"order + stock reserve"| pg
  telr -.->|"payment webhook"| hooks
  aramex -.->|"tracking milestones"| hooks
  hooks -->|"log event, mark paid"| pg

  api -->|"INSERT job"| jobs
  zombie -.->|"reset to retry"| jobs
  jobs --> trig
  jobs -->|"oldest due row"| claim
  trig -.->|"LISTEN wake-up<br/>or 5 s poll"| claim
  claim -->|"imports, PDFs,<br/>notifications"| general
  claim -->|"book_shipment,<br/>process_refund"| ship

  general -->|"read XLSX, store images"| s3
  general -->|"invoices, statements"| pdf
  general -->|"push"| expo
  general -.->|"revalidate cache"| store
  general -->|"15 min maintenance<br/>advisory lock"| pg
  ship -->|"book shipment"| sdk
  ship -->|"refund, reconcile"| telr
  pay -->|"verify stale orders"| telr
  pay -->|"mark paid or cancel"| pg
  sdk -->|"SOAP"| aramex

  pg -.->|"LISTEN socket_event"| rt
  rt --> unacked`,
};
