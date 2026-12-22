---
title: "Form builder"
description: "LuminOS section reference: Form builder"
---

<!-- Generated from theme schema. Edit only inside MANUAL markers. -->

`section/lumin-form-builder`

Reference for the LuminOS **Form builder** section.

:::note[Requirements]
None beyond the LuminOS theme.
:::

## Settings

| Setting | ID | Type |
| --- | --- | --- |
| *Content* | — | Section header |
| Caption | `eyebrow` | text |
| Heading | `title` | inline_richtext |
| Heading tag | `heading_tag` | select |
| Description | `lede` | richtext |
| *Layout* | — | Section header |
| Heading position | `heading_position` | select |
| Content alignment | `content_alignment` | text_alignment |
| Width | `section_width` | select |
| Custom max width | `custom_max_width` | range |
| Form max width | `form_max_width` | range |
| Sidebar width | `sidebar_width` | range |
| Column gap | `grid_gap` | range |
| Field gap | `field_gap` | range |
| *Submit button* | — | Section header |
| Label | `button_label` | text |
| Style | `style_class` | select |
| *Button colors* | — | Section header |
| Background | `custom_button_background` | color |
| Text | `custom_button_text` | color |
| Borders | `custom_button_border` | color |
| Button alignment | `button_alignment` | select |
| Success message | `success_message` | text |
| Show spam protection disclaimer | `show_spam_disclaimer` | checkbox |
| *Form panel* | — | Section header |
| Form background | `form_background` | color |
| Form padding | `form_padding` | range |
| Form corner radius | `form_radius` | range |
| *Input fields* | — | Section header |
| Style | `input_style` | select |
| Background | `input_background_color` | color |
| Text | `input_text_color` | color |
| Borders | `input_border_color` | color |
| Border thickness | `border_width` | range |
| Corner radius | `border_radius` | range |
| *Colors* | — | Section header |
| Background | `background_color` | color |
| Use gradient background | `background_gradient` | checkbox |
| Gradient | `background_gradient_color` | color_background |
| Text | `foreground_color` | color |
| Muted text | `foreground_muted_color` | color |
| Borders | `border_color` | color |
| Make section rounded | `rounded` | checkbox |
| *Typography* | — | Section header |
| Caption size | `eyebrow_size` | range |
| Heading size | `title_size` | range |
| Heading size (mobile) | `title_size_mobile` | range |
| Description size | `lede_size` | range |
| Field label size | `label_size` | range |
| *Padding* | — | Section header |
| Top | `padding-block-start` | range |
| Bottom | `padding-block-end` | range |
| Left | `padding-inline-start` | range |
| Right | `padding-inline-end` | range |
| *Mobile padding* | — | Section header |
| Top | `padding-block-start-mobile` | range |
| Bottom | `padding-block-end-mobile` | range |
| Left | `padding-inline-start-mobile` | range |
| Right | `padding-inline-end-mobile` | range |

## Blocks

- **Field** (`field`)
- **Info item** (`info`)
- **Form note** (`note`)

<!-- MANUAL:START -->
For building a form step by step, see the [Custom forms and order tracking guide](/guides/forms-track-order/).
<!-- MANUAL:END -->
