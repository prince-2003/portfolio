import type { ProjectDiagram } from "@/types";

// Sources:
// - Device / PWA (Splitr repo): src/core/store/queueSlice.ts, src/core/store/ledgerSlice.ts,
//   src/core/store/index.ts (Zustand persist -> localStorage), src/core/deviceAuth.ts
//   (non-extractable ECDSA P-256 keys in IndexedDB, canonical request signing), src/core/api/http.ts,
//   src/core/deviceAuthWs.ts, src/hooks/useSyncLifecycle.ts, src/core/queryClient.ts,
//   src/features/modals/ConflictDetailModal.tsx, src/features/banners/ConflictBanner.tsx,
//   src/core/ledger.ts (integer paise, computeSimplifiedDebts), src/features/modals/SettleModal.tsx
//   (upi://pay QR), src/utils/accountRecovery.ts (@simplewebauthn/browser), vite.config.ts
//   (vite-plugin-pwa / Workbox), public/sw-push.js.
// - Edge: Dockerfile, nginx.conf (static shell + /api and /api/ws reverse proxy).
// - API (DevDynamics backend repo): src/app.ts, src/middleware/auth/deviceSignature.ts,
//   src/middleware/auth/idempotency.ts, src/models/idempotency.ts, src/services/ledger/*.ts
//   (expectedVersion -> 409), src/services/nudges.ts, src/services/passkey/*.ts,
//   src/services/recoveryCodes.ts (peppered HMAC-SHA256), src/utils/webPush.ts, src/utils/db.ts.
// - Real-time: src/ws/server.ts, src/ws/auth.ts, src/ws/rooms.ts, src/ws/broadcast.ts.
// - Data: src/utils/coordination.ts (hand-rolled RESP client: SET NX PX nonces, EVAL rate windows,
//   PUBLISH/SUBSCRIBE), src/utils/rateLimitStore.ts, src/models/*.ts, docker-compose.yml.
export const splitrDiagram: ProjectDiagram = {
  caption:
    "Writes made offline are queued on the device with their nonce, then signed by a non-extractable device key and replayed in order when the connection returns. The server uses that nonce as an idempotency key, so a replayed write is applied only once, and an edit to an outdated version returns a 409 conflict for the user to resolve.",
  source: `flowchart LR
  subgraph pwa["DEVICE · PWA"]
    UI["React 19 views<br/>groups · expenses · settle"]
    Queue["Mutation queue<br/>FIFO · temp IDs · nonce"]:::key
    LS[("localStorage<br/>Zustand persist · queue")]:::store
    Conflict["Conflict review<br/>keep mine or discard"]
    Signer["Request signer<br/>ECDSA P-256 · nonce + ts"]:::key
    IDB[("IndexedDB<br/>non-extractable keys")]:::store
    RQ["TanStack Query<br/>server-state cache"]
    Ledger["Ledger math<br/>integer paise · simplify"]
    Settle["Settle-up QR<br/>upi://pay link"]
    WSC["WS client<br/>signed auth · reconnect"]
    SW["Service worker<br/>Workbox shell · push"]
  end

  Authn["Platform authenticator<br/>WebAuthn passkey"]:::ext
  UPIApp["UPI payment app"]:::ext
  PushSvc["Browser push service"]:::ext

  subgraph edge["EDGE · DOCKER"]
    Nginx["nginx<br/>static shell · /api proxy"]
  end

  subgraph api["API · EXPRESS 5"]
    Guard["Helmet · CORS<br/>rate-limit windows"]
    Verify["Signature verify<br/>canonical req · 5 min window"]:::key
    Idem["Idempotency guard<br/>nonce = key · cached reply"]:::key
    Svc["Ledger services<br/>version check · Mongo txn"]
    Access["Passkeys · recovery<br/>SimpleWebAuthn · HMAC codes"]
    Push["Web Push sender<br/>VAPID"]
  end

  subgraph rt["REAL-TIME"]
    Hub["WebSocket hub<br/>/ws · signed auth · rooms"]
    Bus["Broadcast bus<br/>pub/sub channel"]
  end

  subgraph data["DATA"]
    Mongo[("MongoDB replica set<br/>ledger · balances · keys")]:::store
    Redis[("Redis<br/>nonces · counters · pub/sub")]:::store
  end

  UI -->|"offline write"| Queue
  UI -->|"online write"| Signer
  Queue -.->|"persist"| LS
  Queue -.->|"409 stale version"| Conflict
  Queue -->|"replay on reconnect"| Signer
  IDB -->|"private key handle"| Signer
  UI --> RQ
  RQ --> Ledger
  Ledger --> Settle
  Settle -.->|"scan to pay"| UPIApp
  UI -.->|"register · sign in"| Authn
  SW <-.->|"subscribe · push"| PushSvc

  Signer -->|"HTTPS · x-signature"| Nginx
  RQ -->|"signed GET"| Nginx
  WSC <-->|"WSS /api/ws"| Nginx
  Nginx --> Guard
  Nginx <-->|"upgrade"| Hub
  Guard --> Verify
  Guard --> Access
  Verify -->|"GET nonce SET NX"| Redis
  Verify --> Idem
  Idem -->|"unique nonce record"| Mongo
  Idem --> Svc
  Svc --> Mongo
  Access --> Mongo
  Guard -.->|"window counters"| Redis

  Svc -.->|"publish"| Bus
  Bus <-.->|"PUBLISH · SUBSCRIBE"| Redis
  Bus -.->|"query.invalidate"| Hub
  WSC -.->|"invalidate · refetch"| RQ
  Svc -.-> Push
  Push -.->|"VAPID push"| PushSvc`,
};
