---
source: scripts/contracts/generate-asyncapi-types.ts
source_sha256: 7543d5a0d9097c21e736dec2da7225fe27a981b29340012647666bd24caaa878
context_sha256: 5b37ca15d3adc7a396ba3cfad0afa5b87b4b17b5b33f1e1182abb20d5de0a1db
generated_at: 2026-12-19T10:48:16.466511+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/generate-asyncapi-types.ts

## Purpose
A CLI script (`tsx`) that reads the bundled root `asyncapi.yaml` and generates TypeScript realtime contract types into the file given by the required `--out` argument. This copy is the frontend/SSE-client variant of a script shared with the backend repo. It also emits a map of inlined JSON Schemas for runtime validation of SSE frames, while the backend copy emits queue-payload Zod validators instead. Only the input format and the channel/message-naming machinery are still shared, and fixes there have to be mirrored by hand.

## Key elements
- `AsyncApiChannel`, `AsyncApiMessage`, `JsonSchema`, `AsyncApiDocument`: minimal typings of the parts of an AsyncAPI 3.0 document the script reads. `x-transport: sse` is the vendor extension that marks SSE channels.
- `ROOT`, `INPUT`, `OUTPUT`: the repo root (derived from `import.meta.url`), the `asyncapi.yaml` input, and the output path from `requiredPath('out', ROOT)`.
- `toPascalCase` / `refToTypeName`: sanitize names and turn `#/components/...` refs into generated type names.
- `resolveMessagePayloadType`: returns the payload type name a message resolves to, or `'unknown'` if the message isn't declared. It uses `Object.hasOwn` rather than a nullish check to satisfy `no-unnecessary-condition`.
- `collectChannelMessageEntries`: builds sorted `{channelName, messageType}` entries for the channels a predicate selects. It takes the first message of each channel.
- `inlineReferences`: recursively replaces `$ref`s to `components.schemas` with their targets. An unknown ref becomes `{}`.
- `renderPayloadSchemas`: emits the `Record<SseEventName, Record<string, unknown>>` constant of inlined payload schemas.
- `renderLiteralArray`: emits a readonly `as const` string array.
- `renderPayloadMap`: emits an event-name to payload-type interface.
- `toConstantKey`: turns a channel name into a SCREAMING_SNAKE key with the namespace prefix stripped.
- `renderChannelNamespace`: emits a per-namespace channel-name constant object plus its union type. Namespaces are discovered from the contract.
- The script also imports Modelina's `TypeScriptGenerator` and `typeScriptDefaultModelNameConstraints`, and `parse` from `yaml`. These are used further down, in part of the file not shown here.

Per the header comment, the output covers payload interfaces, message aliases, per-namespace channel constants and unions, SSE event name/payload maps, and the inlined-schema map.

## Relationships
- `scripts/cli.ts`: supplies `requiredPath`, which resolves the mandatory `--out` argument.
- `scripts/lighthouse/evaluate.ts` and `tests/cross-cutting/module-map.spec.ts`: they are graph neighbors, but this file shows no direct interaction with either.

## Notes
- Usage: `tsx scripts/contracts/generate-asyncapi-types.ts --out <path>`. The header comment says the caller points `--out` next to the generated REST client.
- A schema carrying `x-openapi-schema: <Name>` was copied in from the REST contract. It is imported from the REST models instead of being declared again, and only that marker decides.
- SSE channels are identified by the `x-transport` extension, not by a name prefix such as `observability.`.
- The input here is the public subset of the contract. The backend generates from the whole contract, so only its output includes queue payloads.
- The inlined JSON Schema map is deliberately typed loosely, because `as const` would make arrays `readonly`, which JSON Schema consumers' parameter types reject.
