---
title: "Product quiz"
description: "LuminOS section reference: Product quiz"
---

<!-- Generated from theme schema. Edit only inside MANUAL markers. -->

`section/lumin-product-quiz`

Reference for the LuminOS **Product quiz** section.

:::note[Requirements]
Product or shop metafields
:::

## Settings

| Setting | ID | Type |
| --- | --- | --- |
| *Size* | — | Section header |
| Width | `section_width` | select |
| Make section rounded | `rounded` | checkbox |
| *Style* | — | Section header |
| Content max width | `max_width` | range |
| Alignment | `content_alignment` | select |
| Style | `product_style` | select |
| Corner radius | `corner_radius` | range |
| Button corner radius | `button_corner_radius` | range |
| Background | `color_background` | color |
| Surface | `color_surface` | color |
| Text | `color_text` | color |
| Muted text | `color_muted` | color |
| Border | `color_border` | color |
| Accent | `accent_color` | color |
| Theme editor preview | `editor_preview` | select |
| *No match* | — | Section header |
| No match heading | `no_match_heading` | text |
| No match text | `no_match_text` | textarea |
| No match link | `no_match_link` | url |
| No match link label | `no_match_link_label` | text |
| Fallback products | `fallback_products` | product_list |
| Fallback collection | `fallback_collection` | collection |
| *Matching* | — | Section header |
| Product pool | `product_pool` | collection |
| Default result count | `default_results` | range |
| *Labels* | — | Section header |
| Progress label | `progress_label` | text |
| Next label | `next_label` | text |
| See results label | `see_results_label` | text |
| Back label | `back_label` | text |
| Adding label | `adding_label` | text |
| Added label | `added_label` | text |
| Error label | `error_label` | text |
| *Top divider* | — | Section header |
| Shape | `shape_divider_top` | select |
| Height | `shape_divider_top_height` | range |
| Mobile height | `shape_divider_top_height_mobile` | range |
| Corner radius | `shape_divider_top_rounded_radius` | range |
| Shape color | `shape_divider_color_top` | color |
| Layer color | `shape_divider_layer_color_top` | color |
| Invert (extend into neighbors) | `shape_divider_top_invert` | checkbox |
| Flip horizontally | `shape_divider_top_flip` | checkbox |
| Animate | `shape_divider_top_animate` | checkbox |
| Animation direction | `shape_divider_top_animation_direction` | select |
| Animation speed | `shape_divider_top_animation_speed` | select |
| *Bottom divider* | — | Section header |
| Shape | `shape_divider_bottom` | select |
| Height | `shape_divider_bottom_height` | range |
| Mobile height | `shape_divider_bottom_height_mobile` | range |
| Corner radius | `shape_divider_bottom_rounded_radius` | range |
| Shape color | `shape_divider_color_bottom` | color |
| Layer color | `shape_divider_layer_color_bottom` | color |
| Invert (extend into neighbors) | `shape_divider_bottom_invert` | checkbox |
| Flip horizontally | `shape_divider_bottom_flip` | checkbox |
| Animate | `shape_divider_bottom_animate` | checkbox |
| Animation direction | `shape_divider_bottom_animation_direction` | select |
| Animation speed | `shape_divider_bottom_animation_speed` | select |
| *Section decoration* | — | Section header |
| Blob style | `decoration_blob` | select |
| Number of blobs | `decoration_blob_count` | select |
| Primary corner | `decoration_blob_position` | select |
| Fill | `decoration_blob_fill` | select |
| Blob color | `decoration_blob_color` | color |
| Second color | `decoration_blob_color_2` | color |
| Opacity | `decoration_blob_opacity` | range |
| Size | `decoration_blob_size` | range |
| Mobile size | `decoration_blob_size_mobile` | range |
| Blur | `decoration_blob_blur` | range |
| *Padding* | — | Section header |
| Top padding | `padding-block-start` | range |
| Bottom padding | `padding-block-end` | range |

## Blocks

- **Intro** (`intro`)
- **Results** (`results`)
- **Question** (`question`)
- **Answer** (`answer`)

<!-- MANUAL:START -->
For building a quiz step by step, see the [Product quiz guide](/guides/product-quiz/).
<!-- MANUAL:END -->
