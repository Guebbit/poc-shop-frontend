# Design

The plain style of this app, in one page. A design system is the set of choices a screen is built
from; this file lists the colours, so a person, a designer or an AI tool can read them without opening
code.

The colours below are the whole palette, and they match `src/ui/vuetify/theme.ts`: a test
(`tests/cross-cutting/design-md-tokens.spec.ts`) fails when one differs. Typography, spacing, radii and
breakpoints are not in this file and not guarded by that test; who owns each is in the table on
[Design system](docs/understand/design-system.md#who-owns-which-token). The reasoning behind the
palette is in [Design system](docs/understand/design-system.md).

## Principles

- Plain: three brand colours (primary, secondary, tertiary), primary leading and swapped with
  secondary in dark mode; flat surfaces, no decoration that carries no meaning.
- Readable first: every text colour passes WCAG AA on the surface it sits on.
- Two themes, one palette shape: light and dark define the same token names.
- Colour comes from a token, never from a literal in a view.

## Light theme

| Token                | Colour    |
| -------------------- | --------- |
| `primary`            | `#ff9800` |
| `on-primary`         | `#261500` |
| `secondary`          | `#00bcd4` |
| `on-secondary`       | `#00252b` |
| `tertiary`           | `#7c4dff` |
| `on-tertiary`        | `#ffffff` |
| `background`         | `#f6f7fb` |
| `on-background`      | `#1d2433` |
| `surface`            | `#ffffff` |
| `on-surface`         | `#1d2433` |
| `surface-variant`    | `#eef1f8` |
| `on-surface-variant` | `#43506b` |
| `error`              | `#ad1919` |
| `success`            | `#1b5e20` |
| `warning`            | `#8a5200` |
| `info`               | `#01579b` |
| `focus`              | `#1d2433` |
| `link`               | `#a35a00` |

## Dark theme

| Token                | Colour    |
| -------------------- | --------- |
| `primary`            | `#26c6da` |
| `on-primary`         | `#00252b` |
| `secondary`          | `#ffa726` |
| `on-secondary`       | `#261500` |
| `tertiary`           | `#b39dff` |
| `on-tertiary`        | `#1c1145` |
| `background`         | `#0e1116` |
| `on-background`      | `#e7eaf1` |
| `surface`            | `#171b23` |
| `on-surface`         | `#e7eaf1` |
| `surface-variant`    | `#232936` |
| `on-surface-variant` | `#aab4c8` |
| `error`              | `#ff8a80` |
| `success`            | `#66bb6a` |
| `warning`            | `#ffb74d` |
| `info`               | `#4fc3f7` |
| `focus`              | `#26c6da` |
| `link`               | `#ffb74d` |

## Where the rest lives

- Fonts, spacing, radii and breakpoints: the owner table on
  [Design system](docs/understand/design-system.md#who-owns-which-token). Only radii, breakpoints and
  `--font-mono` are set in `src/styles/main.css`.
- Components and their states: [Design system](docs/understand/design-system.md).
