---
source: scripts/e2e/webhook-tls.ts
source_sha256: 199be0b84732c6295fda81f94454900fbfe889d35e85ae18e35310fec340186e
context_sha256: 869faa8796de5f5ea94b0ecdec0f469108ed7160e5c6f3b1043ba28faa36b75a
generated_at: 2026-12-14T09:39:57.783108+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/webhook-tls.ts

## Purpose
Holds the TLS material for the demo webhook sink: a test CA and a leaf certificate for `127.0.0.1` signed by that CA. Webhook URLs are always `https://`, so a loopback receiver needs a certificate the backend trusts. This file loads the PEM files once so the code that serves and the code that reads them share the same copies.

## Key elements
- `WEBHOOK_SINK_TLS` (export): a const object with `ca`, `cert` and `key` as `Buffer`s, read synchronously from `webhook-sink-ca.pem`, `webhook-sink-cert.pem` and `webhook-sink-key.pem`. The shape matches the options `node:https` accepts.
- `TLS_DIRECTORY` (private): the `tls` directory next to this file, resolved with `import.meta.dirname`.
- `readPem(name)` (private): reads one file from `TLS_DIRECTORY` with `readFileSync`.

## Relationships
- `scripts/e2e/webhook-sink.ts`: the serving side. Per the header comment, it serves the leaf certificate.
- `scripts/e2e/webhook-tester.ts`: the reading side. Per the header comment, the live profile's `webhook-tester` is reached through a proxy that serves the same leaf.
- `tests/unit/scripts/e2e/webhook-sink.spec.ts` and `tests/unit/scripts/e2e/webhook-tester.spec.ts`: unit specs for the two modules above. They are neighbors in the dependency graph, but the file content shows no direct interaction with this module.

## Notes
- The three PEM files are the backend's. Its `sync:frontend` copies them here, and the spec-identity check compares them. Do not edit them here. The backend regenerates them with `npm run tool -- scenario:tls`.
- The private key is public on purpose and is only good for loopback.
- The PEM files are read at module import time, so a missing file makes the import throw.
- The backend trusts the CA through its development doubles, and only while the sink URL is set.
