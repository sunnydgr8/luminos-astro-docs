---
title: "Product inventory"
description: "Shows how many pieces are left, as text or a bar"
---

<!-- Generated from theme schema. Edit only inside MANUAL markers. -->

Shows how many pieces are left, as text or a bar.

:::tip[Step-by-step guide]
For the full setup, see the [guide](/guides/product-page-extras/#low-stock).
:::

## Where to find it

In the theme editor, open a product page. Under **Product information → Details**, click **Add block** and choose **Product inventory**.

:::note[Good to know]
Can use product or shop metafields.
:::

## Settings

| Setting | Choices |
| --- | --- |
| Style | Text only, Classic bar, Color-shifting bar, Segmented bar, Minimal line, Claimed vs left, Pill + bar |
| Layout | Card, Standard |
| Stock number | Shopify inventory, Pieces available (set manually). Use Pieces available when you don't track stock in Shopify. |
| Pieces available metafield | Text. namespace.key of a product Integer metafield. Products without it use the number below. |
| Pieces available | 0 to 100 |
| Batch size metafield | Text |
| At 0, show made-to-order message | On or off |
| Low stock threshold | 0 to 100 |
| Almost gone at | 0 to 20 |
| Show low stock quantity | On or off |
| Full bar equals | 5 to 500 pcs |
| Segments | 5 to 20 |
| Only show when stock is low | On or off |
| Animate bar on variant change | On or off |
| Animate number | On or off |
| On first view | No animation, Fill up from empty, Drain from full |
| When stock doesn't change | No effect, Shimmer, Pulse |

### Messages

| Setting | Choices |
| --- | --- |
| In stock | Text. Use [count] for the number. |
| Low stock | Text |
| Almost gone | Text |
| Sold out | Text |
| Made to order / backorder | Text. Shown at 0 when you keep selling. |
| Claimed label | Text. Claimed = full bar minus pieces left. |
| Left label | Text |
| Pill icon | None, Fire, Clock, Lightning bolt, Sparkles, Box, Heart |
| Small note | Text |

### Appearance

| Setting | Choices |
| --- | --- |
| Text color | Colour |
| In stock color | Colour |
| Low stock color | Colour |
| Almost gone color | Colour |
| Border color | Colour |
| Bar height | 2 to 16 px |
| Corner radius | 0 to 24 px |

### Padding

| Setting | Choices |
| --- | --- |
| Top | 0 to 100 px |
| Bottom | 0 to 100 px |
| Left | 0 to 100 px |
| Right | 0 to 100 px |

<!-- MANUAL:START -->
<!-- MANUAL:END -->
