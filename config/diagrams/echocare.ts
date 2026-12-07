import type { ProjectDiagram } from "@/types";

// Sources:
//   DASHBOARD - frontend/app/patients/new/page.tsx (onboarding form, voice list fetch, voice preview,
//               POST /patients), frontend/app/api/test/murf-voice/route.ts (Next proxy for the preview)
//   API       - backend/app.js, backend/routes/routes.js, backend/controllers/patientController.js
//               (patient + medication_schedules + one call_schedules row per time slot),
//               backend/controllers/callController.js (getAvailableVoices, testMurfVoice),
//               backend/services/murfService.js (getAvailableVoices, generateAudio over REST)
//   SCHEDULER - backend/services/schedulerService.js (node-cron every minute, due-row query, call SID update),
//               backend/services/twilioService.js (initiateCall via calls.create, activeCalls Map)
//   TELEPHONY - backend/services/twilioService.js (answer webhook returns TwiML Connect/Stream,
//               setupTwilioStreamSocket on /twilio-stream: start / media / stop events)
//   PIPELINE  - backend/services/streamingPipelineService.js (StreamingPipelineSession: audio relay with
//               telephonyPlaybackEndTime, isAiAudible, interrupt(), hang-up on CALL_COMPLETE),
//               backend/services/googleSpeechService.js (MULAW 8 kHz phone_call model, interim results,
//               semantic endpointing 380 / 480 / 900 ms), backend/services/geminiService.js
//               (generateContentStream + AbortSignal), backend/utils/sentenceChunker.js,
//               backend/services/murfService.js (MurfStreamingSession: stream-input WS, ULAW 8 kHz,
//               per-turn context_id, clear_context)
//   POST-CALL - streamingPipelineService.js cleanup() + geminiService.generateConversationSummary
//   DATA      - backend/schema/schema.sql, backend/config/database.js (Supabase client, pg schema check)
export const echocareDiagram: ProjectDiagram = {
  caption:
    "A cron job dials due check-ins through Twilio, and each answered call becomes a two-way WebSocket loop: caller audio goes to Google speech-to-text, Gemini streams the reply, and Murf.AI voices it clause by clause, with a structured clinical summary written back to Supabase when the call ends. The design choice worth noticing is the barge-in: the server tracks how long the phone will keep playing audio already sent, so if the caller talks over it, one interrupt clears Twilio's buffer, cancels the Murf context and aborts the Gemini stream together.",
  source: `flowchart LR
  subgraph dash["DASHBOARD - NEXT.JS"]
    onboard["Patient onboarding form<br/>name, phone, language"]
    picker["Voice picker<br/>per-language list + preview"]
  end

  subgraph api["API - EXPRESS"]
    patientApi["Patient API<br/>PatientController"]
    voiceApi["Voice API<br/>catalog + preview"]
    murfRest["Murf.AI REST<br/>voices, preview audio"]:::ext
  end

  subgraph data["DATA - SUPABASE POSTGRES"]
    patientsT[("patients<br/>language, voice_profile")]:::store
    medsT[("medication_schedules<br/>dose, time slots")]:::store
    callsT[("call_schedules<br/>status, call SID, notes")]:::store
  end

  subgraph sched["SCHEDULER"]
    cron["Call scheduler<br/>node-cron, every minute"]
    dialer["Outbound dialer<br/>TwilioService.initiateCall"]
    sessions[("Call sessions<br/>in-memory, by CallSid")]:::store
  end

  subgraph tel["TELEPHONY"]
    phone["Patient phone"]
    twilio["Twilio Voice<br/>outbound call"]:::ext
    answerHook["Answer webhook<br/>TwiML Connect + Stream"]
    mediaWs["Media stream socket<br/>WS /twilio-stream"]:::key
  end

  subgraph voice["VOICE PIPELINE - PER CALL"]
    stt["Google Speech-to-Text<br/>streaming, interim results"]:::ext
    endpoint["Turn detection<br/>onset + 380-900 ms endpoint"]
    barge["Barge-in controller<br/>clear, cancel, abort"]:::key
    gemini["Gemini<br/>streamed reply"]:::ext
    chunker["Sentence chunker<br/>clause-sized pieces"]:::key
    murfWs["Murf.AI streaming TTS<br/>WS, 8 kHz mu-law"]:::ext
    relay["Audio relay<br/>tracks playback end"]:::key
  end

  subgraph post["POST-CALL"]
    wrapUp["Call wrap-up<br/>on stream stop or close"]
  end

  onboard -->|"POST /api/patients"| patientApi
  picker -->|"GET voice-models, preview"| voiceApi
  voiceApi -->|"REST"| murfRest
  patientApi -->|"insert patient"| patientsT
  patientApi -->|"insert medication"| medsT
  patientApi -->|"one row per time slot"| callsT

  cron -->|"poll due rows, set in_progress + call SID"| callsT
  cron -->|"language, voice, medication"| dialer
  dialer -->|"REST calls.create"| twilio
  dialer -->|"session context"| sessions

  twilio <-->|"PSTN voice"| phone
  twilio -->|"POST on answer"| answerHook
  answerHook -->|"TwiML: stream to wss"| twilio
  twilio <-->|"WS, base64 mu-law 8 kHz"| mediaWs
  sessions -->|"context on start event"| mediaWs

  mediaWs -->|"caller audio"| stt
  stt -->|"interim transcripts"| endpoint
  endpoint -->|"speech onset while AI audible"| barge
  endpoint -->|"final utterance + last 6 turns"| gemini
  gemini -->|"token stream"| chunker
  chunker -->|"WS text per turn context"| murfWs
  murfWs -->|"audio chunks"| relay
  relay -->|"media frames to caller"| mediaWs
  relay -.->|"playback end time"| barge
  barge -->|"Twilio clear event"| mediaWs
  barge -->|"clear_context"| murfWs
  barge -.->|"abort stream"| gemini

  mediaWs -.->|"stop or close"| wrapUp
  wrapUp -->|"transcript to JSON summary"| gemini
  wrapUp -->|"notes + completed, by call SID"| callsT`,
};
