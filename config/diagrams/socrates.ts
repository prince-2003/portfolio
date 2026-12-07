import type { ProjectDiagram } from "@/types";

// Sources:
//   CLIENT  - socrates: app/auth/page.tsx (Firebase sign-in, /check_session, /sessionLogin),
//             app/dashboard/problems/page.tsx, app/dashboard/problems/[id]/page.tsx (runTests, fetchAIHint),
//             app/dashboard/submit-problems/page.tsx, components/ChatWindow.tsx,
//             components/ui/CodeEditor.tsx (@monaco-editor/react), components/dashboard_nav.tsx, lib/firebase.ts
//   API     - socrates-be: main.py (CORS, session routes, verify_session_token, /fetch-data, /add-data),
//             apps/chat/route.py (/api/ask), schema.py (ChatRequest), firebase_client.py, render.yaml
//   AI      - socrates-be: apps/chat/utils.py (session_memory, Socratic prompt, gemini-1.5-flash)
//   DATA    - socrates-be: main.py + apps/chat/utils.py (Firestore "problems" collection via firebase_admin)
export const socratesDiagram: ProjectDiagram = {
  caption:
    "Firebase sign-in is swapped for an httpOnly session cookie, problems come from Firestore through FastAPI, and hints come from Gemini. The detail worth noticing: code is graded entirely in the browser, and only the indexes of failing tests go to the server, which looks up those test cases and builds them into the Socratic prompt.",
  source: `flowchart LR
  subgraph web["CLIENT - NEXT.JS 14"]
    authPage["Auth page<br/>email + password"]
    navBar["Dashboard nav<br/>logout"]
    runner["In-browser test runner<br/>new Function per case"]:::key
    chatWin["Hint chat window<br/>enable-hints toggle"]
    editor["Problem page<br/>Monaco editor, JS"]
    problemList["Problem list"]
    submitForm["Submit problem form<br/>test cases as JSON"]
  end

  subgraph api["API - FASTAPI ON RENDER"]
    sessionRoutes["Session routes<br/>login, check, logout"]
    fetchData["GET /fetch-data"]
    addData["POST /add-data"]
    askRoute["POST /api/ask"]:::key
    guard["verify_session_token<br/>check_revoked=True"]
    adminSdk["Firebase Admin SDK"]
  end

  subgraph ai["AI TUTOR"]
    memory[("Chat memory<br/>in-process, per cookie")]:::store
    promptBuilder["Socratic prompt<br/>code + failed test cases"]:::key
    gemini["Gemini 1.5 Flash"]:::ext
  end

  subgraph data["FIREBASE"]
    fbAuth["Firebase Auth"]:::ext
    firestore[("Firestore<br/>problems collection")]:::store
  end

  authPage -->|"sign in, ID token"| fbAuth
  authPage -->|"POST idToken"| sessionRoutes
  navBar -->|"logout"| sessionRoutes
  sessionRoutes -->|"create / verify cookie"| adminSdk

  problemList -->|"GET + cookie"| fetchData
  editor -->|"GET ?id + cookie"| fetchData
  submitForm -->|"POST + cookie"| addData
  fetchData -->|"Depends"| guard
  addData -->|"Depends"| guard
  guard -->|"verify_session_cookie"| adminSdk
  adminSdk -->|"revocation check"| fbAuth
  fetchData -->|"read"| firestore
  addData -->|"add doc"| firestore

  runner -->|"failedIndexes"| askRoute
  chatWin -->|"prompt + editor code"| askRoute
  askRoute -->|"problem by id"| firestore
  askRoute -->|"cookie as key"| memory
  memory -->|"history"| promptBuilder
  askRoute --> promptBuilder
  promptBuilder -->|"generate_content"| gemini`,
};
