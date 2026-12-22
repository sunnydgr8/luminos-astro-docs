---
title: "Delivery estimator"
description: "LuminOS block reference: Delivery estimator"
---

<!-- Generated from theme schema. Edit only inside MANUAL markers. -->

`block/delivery-estimator`

Reference for the LuminOS **Delivery estimator** block.

:::note[Requirements]
None beyond the LuminOS theme.
:::

## Settings

| Setting | ID | Type |
| --- | --- | --- |
| Style | `style` | select |
| *Cutoff time* | — | Section header |
| Cutoff hour | `cutoff_hour` | range |
| Cutoff minute | `cutoff_minute` | select |
| Store timezone | `timezone` | text |
| Processing days | `processing_days` | range |
| Monday | `ship_mon` | checkbox |
| Tuesday | `ship_tue` | checkbox |
| Wednesday | `ship_wed` | checkbox |
| Thursday | `ship_thu` | checkbox |
| Friday | `ship_fri` | checkbox |
| Saturday | `ship_sat` | checkbox |
| Sunday | `ship_sun` | checkbox |
| Carriers deliver on Saturday | `deliver_saturday` | checkbox |
| Non-shipping dates | `holidays` | textarea |
| *Country rules* | — | Section header |
| Default minimum delivery days | `default_min_days` | range |
| Default maximum delivery days | `default_max_days` | range |
| Country rules | `country_rules` | textarea |
| Hide for countries not in the rules | `hide_unlisted` | checkbox |
| *Delivery message* | — | Section header |
| Message | `message` | text |
| Show country line | `show_country_line` | checkbox |
| Country line | `country_line` | text |
| Countdown label | `countdown_label` | text |
| Arrival label | `arrival_label` | text |
| Step 1 label | `step_ordered` | text |
| Step 2 label | `step_shipped` | text |
| Step 3 label | `step_delivered` | text |
| Show message under timeline | `timeline_show_message` | checkbox |
| "Today" label | `today_label` | text |
| Date format | `date_format` | select |
| Show date range (min – max) | `show_range` | checkbox |
| *Appearance* | — | Section header |
| Icon | `icon` | select |
| Accent color | `accent_color` | color |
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
For cutoff times, country rules and the pitfalls to avoid, see the [Delivery estimator and countdown guide](/guides/delivery-countdown/).
<!-- MANUAL:END -->
