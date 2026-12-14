# Review notes for engine capabilities

[Patch against the reviewed base](https://github.com/MikalaiKryvusha/RemoteLLM/compare/b291a865dfda89bcf6962d4f1e5a9418b68456e9...b3252970954ad9a252a9cc1431407827cf8c2e5e)

## Public contract

The engine can provide `modeDescriptions`, `canShowContext` and `canDenyWithMessage`. The server exposes the descriptions as `modes` in agent metadata. It derives `canImport` from the presence of both session methods. The new-chat endpoint for agent metadata also supplies the configured default permission mode.

The permission IDs and the existing create and patch payloads stay the same. The server still validates modes. A client hiding a button does not enforce permissions on the host.

## Client paths

1. `NewChatScreen` looks up the mode stored for the current engine. Claude retains the existing key introduced by the upstream change in b291a86. A mode absent from the current list falls back to the server default.
2. Existing chats take descriptions from their own agent. The shared mode sheet shows the engine's wording, including what happens on the next turn.
3. `PermissionCard` retains the confirmation step. It omits free text if the engine accepts only a decision. The existing per-request flag still controls persistent approval.
4. Context and import actions are hidden when the engine reports them unavailable. An older server that omits new fields retains the previous UI.

## Review checks

- [ ] With the stock Claude engine, choose a permission mode, reload and verify that the next chat remembers the choice.
- [ ] Switch to an engine with a narrower list. A saved Claude-only mode must not be used by the new engine.
- [ ] Change the mode in an older chat. Its setting should be remembered only for that engine.
- [ ] Verify that the command preview and the second confirmation step remain visible on small screens.

## Evidence

Both TypeScript packages built independently on Windows. The screenshots show the combined build with the Codex adapter. The browser test checked three radio options inside the permission sheet, no desktop import link, no persistent grant and no unsupported denial comment. A real CLI approval was declined through the PWA. The model response came from a local test endpoint.
