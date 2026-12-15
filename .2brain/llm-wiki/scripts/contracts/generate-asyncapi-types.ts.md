---
source: scripts/contracts/generate-asyncapi-types.ts
source_sha256: 7543d5a0d9097c21e736dec2da7225fe27a981b29340012647666bd24caaa878
context_sha256: cafe6b307f9108f7acb7893ca9c41baefd70cbf42130ca50698a99a1c24e3002
generated_at: 2026-12-14T09:29:55.878737+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/generate-asyncapi-types.ts

## Purpose
A `tsx` script that reads the bundled root contract `asyncapi.yaml` and generates TypeScript realtime contract types into the file given by the required `--out` argument. It is a copy of a generator shared with a sibling backend repo. This copy also emits an inlined-JSON-Schema map for runtime validation of SSE frames, while the backend copy emits queue-payload Zod validators instead. The header says shared logic (input format, channel/message naming) must be kept in step across both copies by hand.

## Key elements
- `AsyncApiChannel`, `AsyncApiMessage`, `JsonSchema`, `AsyncApiDocument`: minimal typings of the parts of the AsyncAPI 3.0 document the script reads. `AsyncApiChannel` includes the `x-transport` vendor extension, where `sse` marks an SSE channel.
- `ROOT`, `INPUT`, `OUTPUT`: the repo root (derived from `import.meta.url`), the `asyncapi.yaml` path, and the output path from `requiredPath('out', ROOT)`.
- `toPascalCase` / `refToTypeName`: turn source names and `$ref` values into PascalCase type names.
- `resolveMessagePayloadType`: returns the payload type name a message resolves to. It returns `'unknown'` if the message is undeclared or has no payload `$ref`. It uses `Object.hasOwn` instead of a nullish check because of the `no-unnecessary-condition` lint rule.
- `collectChannelMessageEntries`: builds sorted `{channelName, messageType}` entries for the channels a caller-supplied predicate selects. Each channel's first message is resolved to its payload type.
- `inlineReferences`: recursively replaces `#/components/schemas/...` `$ref`s with their targets. An unknown reference becomes `{}`.
- `renderPayloadSchemas`: emits an exported `Record<SseEventName, Record<string, unknown>>` of event name to inlined payload JSON Schema. It is typed loosely on purpose, because `as const` would make arrays `readonly`.
- `renderLiteralArray`: emits a `readonly` `as const` string array.
- `renderPayloadMap`: emits an interface mapping channel name to message type.
- `toConstantKey`: turns a channel name into a SCREAMING_SNAKE key by stripping the namespace prefix.
- `renderChannelNamespace`: emits a per-namespace channel-name constant object plus its union type. Namespaces are discovered from the contract.
- Imports from `@asyncapi/modelina` (`TypeScriptGenerator`, `typeScriptDefaultModelNameConstraints`) for payload interface generation, and `yaml` for parsing.

Other elements mentioned in the header and comments (`messageTypeBlocks`, the SSE event name/payload maps, and the REST-model import handling) are not visible in the portion of the file shown here.

## Relationships
- `scripts/cli.ts`: supplies `requiredPath`, which parses the `--out` argument.

## Notes
- Usage: `tsx scripts/contracts/generate-asyncapi-types.ts --out <path>`.
- SSE channels are selected by their declared `x-transport: sse`, not by the `observability.` name prefix.
- Schemas that carry `x-openapi-schema: <Name>` are imported from the REST models instead of being redeclared; only that marker decides.
- This repo generates from the public subset of the contract, so queue payloads appear only in the backend's output.
- Unused exports are harmless: they are tree-shaken or type-only.
