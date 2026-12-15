---
source: scripts/lighthouse/chrome.ts
source_sha256: 77472339ad11d9ad59bdba5ee2102f2998130576f7cca152eefe49d79c0dc66f
context_sha256: 80be0c3d133739bc2c54efcc4e4752793c6342bf14d99b858965db6bc8d5a3a4
generated_at: 2026-12-14T09:43:39.005646+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/chrome.ts

## Purpose
Launches the Chrome instance used for Lighthouse audits with an "egress lock" on, so nothing leaves the machine during an audit. It combines `chrome-launcher`'s default flags with extra flags that refuse all non-loopback hostnames and addresses, then attaches Puppeteer to the running Chrome.

## Key elements
- `LOOPBACK_HOSTS`: constant tuple `['localhost', '127.0.0.1', '[::1]']`, the hosts a request may name and still count as local.
- `chromeFlags({ root })`: returns the Chrome command-line flags.
  - `--headless=new`.
  - `--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1`: any hostname except loopback fails to resolve.
  - `--proxy-server=127.0.0.1:9`: everything else, including IP literals, goes to a closed port. Chrome bypasses the proxy for loopback by default.
  - When `root` is true, it also adds `--no-sandbox` and `--disable-dev-shm-usage`.
- `AuditBrowser`: interface with `port` (the DevTools port Lighthouse connects to), `browser` (the Puppeteer `Browser`) and `close()` (disconnects Puppeteer, then kills Chrome).
- `launchAuditBrowser()`: launches Chrome through `chrome-launcher`, passing `chromeFlags({ root: process.getuid?.() === 0 })`. It then attaches via `puppeteer.connect` to `http://127.0.0.1:<port>` with `defaultViewport: null` and resolves to an `AuditBrowser`.

## Relationships
- `evaluate.ts`: the module doc names it as the second line of defence; the runner also checks the `network-requests` audit there.
- `tests/unit/scripts/lighthouse/chrome.spec.ts`: the unit test for this module.
- `collect.ts` and `run.ts`: the provided content does not show how they interact with this file.

## Notes
- Chrome is located via `CHROME_PATH`, falling back to `chrome-launcher`'s own search.
- The code uses `puppeteer.connect`, not `launch`, because `launch` would start a second Chrome.
- `defaultViewport: null` leaves the viewport size to Lighthouse's own emulation.
- Root detection uses `process.getuid?.() === 0`. The CI container runs as root, which Chrome refuses to sandbox, and a container's `/dev/shm` is too small.
