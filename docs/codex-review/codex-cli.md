# Review notes for the Codex CLI adapter

[Full patch](https://github.com/MikalaiKryvusha/RemoteLLM/compare/b291a865dfda89bcf6962d4f1e5a9418b68456e9...a0ba103d219e703dc4248502fa711559bfc4692a) · [OpenAI App Server protocol](https://developers.openai.com/codex/app-server/)

## Suggested review order

| Commit | What to check |
| --- | --- |
| [b5e2e48](https://github.com/MikalaiKryvusha/RemoteLLM/commit/b5e2e48) | A queued turn keeps the runtime busy. Missing prices remain unknown. Claude still supplies its own usage estimate. |
| [f3e9916](https://github.com/MikalaiKryvusha/RemoteLLM/commit/f3e9916) | Engine registration, process lifecycle, JSON messages, permissions and event conversion. |
| [e47650f](https://github.com/MikalaiKryvusha/RemoteLLM/commit/e47650f) | The tests run against a local child process with a scripted peer. |
| [a0ba103](https://github.com/MikalaiKryvusha/RemoteLLM/commit/a0ba103) | Installation, configuration, defaults and unsupported features. |

## State and protocol

One CLI process serves an active chat. A short-lived process reads the model catalog. All communication uses stdin and stdout. The code starts the executable directly and passes the project directory as the working directory. Authentication is managed by the CLI under the account running the server.

`Rpc` separates client response IDs from server-initiated requests. An asynchronous line iterator lets the handler record the turn ID before a later line in the same output chunk is processed. Pending calls time out after 30 seconds. Interruption has a separate 15-second deadline. Neither is a limit on model generation time.

The first message waits for initialization. The app persists the returned thread ID and uses it for resume. The session queues subsequent messages. Partial text is transient. A completed assistant item is persisted once per item ID. A stop clears the unsent queue and interrupts the active turn. Outstanding permission requests have abort signals for cancellation and shutdown.

## Access review

| Phone mode | Sandbox | Approval policy |
| --- | --- | --- |
| `default` | read-only | on-request |
| `plan` | read-only | never |
| `acceptEdits` | workspace-write | untrusted |

The reviewer is the user. A positive answer is a single approval. Unsupported broad permission requests receive no additional rights. Unsupported RPC requests return a protocol error. Review the saved mode in an existing configuration before switching engines. The companion capability change provides accurate mode descriptions on the phone.

## Reproduce

Use Node 20 or later. Run each line separately from a clean checkout.

```sh
npm ci --prefix server
npm ci --prefix app
npm --prefix server run test:codex
npm --prefix app run build
```

For manual testing use a separate server config, a disposable project and an authenticated CLI available on PATH. Set `engine` to `codex` and `defaultPermissionMode` to `default`. Check first message, queued follow-up, rejection, interruption and resume after idle close. Verify that legacy Claude chats keep their own engine.

## Scope of verification

Windows x64, Node 24.15.0 and Codex CLI 0.177.4. Six protocol tests passed. In a separate integration run the actual CLI used an isolated profile and a local Responses API fixture. The server resumed the same thread across idle close. A mobile Chromium session selected medium effort, declined an echo command and interrupted a delayed response. The fixture received the rejection. Screenshots show the combined application, with scripted reply text. No private chat data was used.

Not covered by this run are live cloud generation, a physical phone, a live Claude session, the network relay and other operating systems. Importing arbitrary Codex desktop sessions, manual compaction and detailed token accounting remain outside the patch.
