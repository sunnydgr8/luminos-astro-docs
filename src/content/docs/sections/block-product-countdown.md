---
title: "Countdown timer"
description: "LuminOS block reference: Countdown timer"
---

<!-- Generated from theme schema. Edit only inside MANUAL markers. -->

`block/product-countdown`

Reference for the LuminOS **Countdown timer** block.

:::note[Requirements]
Product or shop metafields
:::

## Settings

| Setting | ID | Type |
| --- | --- | --- |
| *Timer* | — | Section header |
| Timer type | `mode` | select |
| Start date | `start_date` | text |
| End date | `end_date` | text |
| Metafield | `metafield_key` | text |
| If the product has no date | `metafield_fallback` | select |
| Ends every day at | `daily_time` | text |
| Duration hours | `evergreen_hours` | range |
| Duration minutes | `evergreen_minutes` | select |
| Timer applies to | `evergreen_scope` | select |
| Restart after (days) | `evergreen_restart_days` | range |
| Store timezone | `timezone` | text |
| Only show on products on sale | `only_on_sale` | checkbox |
| When the timer ends | `end_action` | select |
| End message | `end_message` | text |
| Show warnings in theme editor | `show_editor_warnings` | checkbox |
| *Content* | — | Section header |
| Style | `style` | select |
| Show as card | `show_card` | checkbox |
| Bar start fill | `bar_fill` | range |
| Bar duration | `bar_hours` | select |
| Text | `heading` | text |
| Subtext | `subtext` | text |
| Alignment | `alignment` | select |
| Days | `days_display` | select |
| Show seconds | `show_seconds` | checkbox |
| Show unit labels | `show_labels` | checkbox |
| Unit labels | `unit_labels` | text |
| Digit size | `digit_size` | range |
| *Icon* | — | Section header |
| Icon | `icon` | select |
| Icon name | `icon_name` | text |
| Image icon | `icon_image` | image_picker |
| Icon style | `icon_style` | select |
| Icon stroke | `icon_stroke` | range |
| Icon second color | `icon_color_2` | color |
| Icon size | `icon_size` | range |
| *Colors* | — | Section header |
| Accent color | `accent_color` | color |
| Text on accent | `on_accent_color` | color |
| Text color | `text_color` | color |
| Background color | `background_color` | color |
| Border color | `border_color` | color |
| Corner radius | `corner_radius` | range |
| *Padding* | — | Section header |
| Top | `padding-block-start` | range |
| Bottom | `padding-block-end` | range |
| Left | `padding-inline-start` | range |
| Right | `padding-inline-end` | range |

## Blocks

_No nested blocks._

<!-- MANUAL:START -->
For timer types, sale-only timers and keeping urgency honest, see the [Delivery estimator and countdown guide](/guides/delivery-countdown/).
<!-- MANUAL:END -->
