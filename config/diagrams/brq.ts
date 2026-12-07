import type { ProjectDiagram } from "@/types";

// Sources:
// - Seller app (built by the portfolio owner): brq-seller/app/index.tsx,
//   app/login.tsx, app/(auth)/{auth,sellerRegister,storeRegister,mapScreen}.tsx,
//   app/(home)/{home,myProducts,myStore}.tsx, app/(products)/{order,productList}.tsx,
//   app/(admin)/{admin,sellers,users}.tsx, components/camera.tsx,
//   components/notverified.tsx, helpers/{imagePicker,documentPicker}.ts,
//   api/{auth,user,product,storeRegistration,admin,imageUpload}.ts,
//   utils/{sellerStore,myStore}.ts
// - Buyer app: brq-buyer/app/(tabs)/*, components/home.tsx, api/*.ts,
//   store/*.ts, utils/{calculateZone,calculateStoresBasedOnProducts}.ts
// - Backend: brq-backend/src/index.ts, middleware/*.ts,
//   controllers/auth/{SendOTP,VerifyOTP,RefreshToken}.ts,
//   controllers/stores/{registerSeller,authorizeSeller}.ts,
//   controllers/user/addUserDetails.ts,
//   controllers/products/{searchProductByName,addProducts}.ts,
//   dbFunctions/*.ts, helpers/{redis,mail,customToIdTokenConvertor}.ts,
//   firebase.ts, db.ts, vercel.json
// The final invisible link (~~~) is only a layout hint that keeps the
// backend below the seller app when the chart flips to top-to-bottom.
export const brqDiagram: ProjectDiagram = {
  caption:
    "The seller app (the part I built) next to the buyer app and the shared Express API. Product and store photos upload straight from the phone to an image CDN, so the API only stores URLs, and a new store stays hidden from buyers until an admin approves it.",
  source: `flowchart LR
  subgraph sell["SELLER APP · REACT NATIVE"]
    sLogin["Email OTP login<br/>routes by role claim"]
    sOnboard["Store signup + edit<br/>details, photos"]
    sMap["Map pin picker<br/>reverse geocode"]
    sHome["Catalogue home<br/>locked until approved"]:::key
    sScan["Barcode scanner"]
    sCsv["CSV bulk import<br/>checked + parsed on device"]
    sInv["My products + orders<br/>stock edits"]
    sAdmin["Admin console<br/>stats, store approvals"]
    sPick["Photo picker<br/>up to 3 images"]:::key
    sUpload["Image upload client"]:::key
    sApi["API client hooks<br/>cookie session, 401 handling"]
    sState["Zustand stores<br/>session + catalogue cache"]
    sDisk[("AsyncStorage")]:::store
  end

  subgraph buy["BUYER APP · REACT NATIVE"]
    bUi["Buyer screens<br/>search, voice, cart, map"]
    bMatch["Nearby store matcher<br/>zone grid"]
  end

  subgraph back["BACKEND · EXPRESS ON SERVERLESS"]
    api["REST API<br/>zod-validated routes"]
    authC["OTP auth<br/>hashed code, cookie tokens"]
    mw["Role middleware<br/>any / seller / admin"]
    stores["Stores + zones<br/>register, approve"]
    catalog["Catalogue + stock<br/>full-text + fuzzy search"]
    orders["Orders"]
    redis[("Redis<br/>OTP, admin invite, search cache")]:::store
    pg[("PostgreSQL<br/>stores, products, stock, orders")]:::store
  end

  fb["Firebase Auth<br/>tokens + custom claims"]:::ext
  mail["Email API"]:::ext
  cdn["Image CDN"]:::ext
  maps["Maps + geocoding"]:::ext

  sLogin -->|"new seller"| sOnboard
  sLogin -->|"seller claim"| sHome
  sLogin -->|"admin claim"| sAdmin
  sOnboard --> sMap
  sMap -.->|"tiles, address"| maps
  sMap -->|"pin + address"| sState
  sOnboard --> sPick
  sHome --> sScan
  sHome -->|"tabs"| sInv
  sHome -->|"pick photos"| sPick
  sPick -->|"base64 images"| sUpload
  sUpload -->|"parallel uploads"| cdn
  sUpload -->|"hosted URLs"| sApi
  sHome --> sCsv
  sCsv -->|"rows, one bulk call"| sApi
  sInv --> sApi
  sAdmin --> sApi
  sLogin --> sApi
  sApi -->|"cache catalogue"| sState
  sState -.->|"persist"| sDisk

  sApi -->|"JSON + httpOnly cookies"| api
  bUi --> bMatch
  bUi -.-> maps
  bUi -->|"JSON + cookies"| api
  bMatch -->|"verified stores in zone"| api

  api -->|"public"| authC
  api -->|"protected"| mw
  authC -->|"hashed OTP, 5 min TTL"| redis
  authC -.->|"OTP email"| mail
  authC -->|"mint ID token"| fb
  mw -->|"verify token + claims"| fb
  mw --> stores
  mw --> catalog
  mw --> orders
  stores -->|"set seller claim"| fb
  stores --> pg
  catalog --> pg
  catalog -.->|"1 h search cache"| redis
  orders --> pg
  sDisk ~~~ api`,
};
