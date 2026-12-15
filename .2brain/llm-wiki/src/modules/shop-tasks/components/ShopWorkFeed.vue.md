---
source: src/modules/shop-tasks/components/ShopWorkFeed.vue
source_sha256: c8afdedf67720b82d62f7152f29b02da5876286e9cd82c31f64eaf828a93d01e
context_sha256: 401c35fe3d5cbb700f1ac22a7d14d5e331823c1eb7cad63e0f8e448b8981063b
generated_at: 2026-12-14T12:40:35.235136+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/components/ShopWorkFeed.vue

## Purpose
A renderless Vue component. It is mounted in the app bar for as long as the shell is, and that keeps the staff nav badge counts fed. It does this by calling `useShopWorkFeed()` in its setup.

## Key elements
- `<script setup lang="ts">`: imports `useShopWorkFeed` and calls it once, with no arguments and no use of the return value.
- `<template>`: a single `<span hidden />`, so nothing is visible.

## Relationships
- `src/modules/shop-tasks/composables/use-shop-work-feed.ts`: provides `useShopWorkFeed`. All the feed behavior lives there, and this component only gives it a lifecycle by mounting it.

`src/modules/shop-tasks/index.ts` is a graph neighbor. This file's content shows no direct interaction with it.

## Notes
- The component exists for its side effect. If it isn't mounted, the nav badge counts are not fed.
- Its lifetime is tied to wherever it is mounted (the app bar), so the feed runs for as long as the shell does.
