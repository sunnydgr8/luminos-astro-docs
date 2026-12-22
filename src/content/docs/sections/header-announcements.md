---
title: "Announcement bar"
description: "LuminOS section reference: Announcement bar"
---

<!-- Generated from theme schema. Edit only inside MANUAL markers. -->

`section/header-announcements`

Reference for the LuminOS **Announcement bar** section.

:::note[Requirements]
None beyond the LuminOS theme.
:::

## Settings

| Setting | ID | Type |
| --- | --- | --- |
| *Layout* | — | Section header |
| Layout | `layout` | select |
| Message transition | `message_transition` | select |
| Change message every | `rotation_speed` | range |
| Marquee speed | `marquee_speed` | range |
| Show arrows on desktop | `show_arrows` | checkbox |
| Rotation indicator | `indicator` | select |
| Let shoppers close the bar | `dismissible` | checkbox |
| *Right side (Split layout)* | — | Section header |
| Text | `side_text` | text |
| Countdown ends | `side_end_date` | text |
| Or count down daily to | `side_daily_end_time` | text |
| Icon | `side_icon` | select |
| *Countdown* | — | Section header |
| Style | `timer_format` | select |
| Timer color | `timer_color` | color |
| Box / pill background | `timer_bg` | color |
| Unit labels | `unit_labels` | text |
| Show the end date when more than | `date_after_days` | range |
| Store timezone | `timezone` | text |
| *Mobile* | — | Section header |
| Transition on mobile | `mobile_style` | select |
| Text size | `mobile_font_size` | range |
| *Colors* | — | Section header |
| Background color | `background_color` | color |
| Text color | `text_color` | color |
| Divider thickness | `divider_width` | range |
| Divider color | `divider_color` | color |
| *Size and spacing* | — | Section header |
| Section width | `section_width` | select |
| Make section rounded | `rounded` | checkbox |
| Top | `padding-block-start` | range |
| Bottom | `padding-block-end` | range |

## Blocks

- **_announcement** (`_announcement`)

<!-- MANUAL:START -->
Step-by-step setup with screenshots: [Announcement bar guide](/guides/announcement-bar/).
<!-- MANUAL:END -->
