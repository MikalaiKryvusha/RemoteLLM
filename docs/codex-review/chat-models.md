# Review notes for the model picker

[Patch against the reviewed base](https://github.com/MikalaiKryvusha/RemoteLLM/compare/b291a865dfda89bcf6962d4f1e5a9418b68456e9...2a36d978fc2dedc6f1341ef9e79410050dcf4d6d)

## Reproduction

1. Keep a chat from the previous engine and change the default for new chats.
2. Open the model picker for a new chat. Then open the other chat in the same tab.
3. Before this change the shared browser promise can return the first engine's models for both chats. The server validates a selected model against the actual chat engine, so a displayed choice can fail when applied.

## Trace the change

- In `server/src/http.ts`, the existing GET endpoint accepts an optional `chatId`. In `server/src/runtime.ts`, the server resolves it through the stored chat and the existing engine registry. A missing chat returns the normal error. The caller cannot supply an arbitrary engine name.
- With no chat ID the endpoint retains its original meaning. Existing clients can keep calling `GET /api/models`. Legacy chats without an engine ID still resolve to Claude.
- In `app/src/store.ts` the promise cache is keyed by engine ID. A rejection drops the failed promise so a retry can reach the server.
- Both the chat menu and the picker use the current chat. The new-chat form keeps the old browser keys for Claude and scopes the other keys by engine. Its component key includes the engine ID so the initial fallback cannot carry the wrong model across a provider change.

## Review checks

- [ ] Verify the model selector in an existing chat and in a new chat, in both orders.
- [ ] Select an explicit model and medium effort, then choose the default again. Other engines' saved settings should remain intact.
- [ ] Check the network log for a chat ID on requests for existing chats. Repeated requests for the same engine can reuse its cached list.
- [ ] Repeat with an older server that ignores the optional query parameter.

The cache assumes one catalog per engine for the current browser session. Separate catalogs by project or account would need a more specific key.

## Evidence

Built the client and server independently on Windows with Node 24.15.0. In the combined PWA run, Chromium used a 390 × 844 viewport. The Codex picker read the installed CLI catalog from an isolated profile. A seeded Claude chat used a stub catalog to avoid an external call. The browser requested `/api/models?chatId=legacy`. No live Claude account was used.
