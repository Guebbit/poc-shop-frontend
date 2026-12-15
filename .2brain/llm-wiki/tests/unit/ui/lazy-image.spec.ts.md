---
source: tests/unit/ui/lazy-image.spec.ts
generated_at: 2026-12-14T15:09:51.655644+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/lazy-image.spec.ts

## Purpose
Vitest unit spec for the `LazyImage.vue` molecule. It pins the component's non-visual decisions: which picture is shown (real image vs. placeholder), what `alt` text is announced, per-URL failure state, and the loading and layout attributes. These behaviors are invisible until they break, so they are tested here instead of in the visual suite.

## Key elements
- `beforeAll(() => loadLocale('en'))`: loads the English dictionary. Without it, `t('image.placeholder-alt')` returns the key itself and the alt comparison passes trivially.
- `PLACEHOLDER_ALT`: read from the English locale JSON (`image['placeholder-alt']`), not hard-coded.
- `mountImage(props)`: mounts `LazyImage` with a default `alt` of `'Photo of Blue Widget'` and the `vuetify` and `i18n` plugins.
- `mainImage(wrapper)`: the last `img`, i.e. the full-image layer under any thumbnail.
- `thumbnailImage(wrapper)`: finds `[data-test="lazy-image-thumbnail"]`.
- Four `describe` groups:
  - **Which picture is shown**
    - The real `src` is resolved against the HTTP client's configured base URL.
    - `undefined`, `null` and `''` all give the placeholder `src` `/images/no-image-placeholder.svg` with `data-placeholder="true"`.
    - The placeholder appears only after the `error` event.
    - Changing the `src` prop clears the failed state.
  - **What it announces**
    - The caller's `alt` is used for the real image.
    - The localized placeholder alt is used when the placeholder is shown.
    - An explicit `alt=""` stays empty even on the placeholder.
  - **How it loads**
    - `loading` is `lazy` by default and `eager` with `eager: true`.
    - Width and `aspect-ratio` are reserved through inline style.
    - `max-width: 100%` is always set.
    - `fill` uses `width: 100%` and no pixel width.
    - `roundedClass` is applied as a class.
    - With no thumbnail, only one `img` renders.
  - **The thumbnail tier**
    - `thumbnailSrc` renders a second, decorative `img` (`alt=""`, `aria-hidden="true"`), resolved against the API base URL.
    - It is independent of `src` and is not derived from it.
    - It is removed once the full image fails.

## Relationships
This file has no graph neighbors. It imports the component under test, the Vuetify plugin, the i18n setup, the HTTP client instance and the English locale JSON through `@/` aliases, but none of these are tracked as dependency-graph neighbors.

## Notes
- Failure is simulated by triggering `error` on the main `img`. A slow-loading image must keep its real `src` until then.
- The `alt=""` case represents the navigation avatar, whose button already carries the accessible name.
- The `v-for` recycling test (`setProps` after an error) guards against one broken image poisoning every later row.
