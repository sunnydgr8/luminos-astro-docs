---
title: "Delivery estimator"
description: "Tells shoppers when their order will arrive, based on your shipping days and their country"
---

<!-- Generated from theme schema. Edit only inside MANUAL markers. -->

Tells shoppers when their order will arrive, based on your shipping days and their country.

:::tip[Step-by-step guide]
For the full setup, see the [guide](/guides/delivery-countdown/).
:::

## Where to find it

In the theme editor, open a product page. Under **Product information → Details**, click **Add block** and choose **Delivery estimator**.

## Settings

| Setting | Choices |
| --- | --- |
| Style | Inline, Countdown card, Timeline, Progress bar |

### Cutoff time

| Setting | Choices |
| --- | --- |
| Cutoff hour | 0 to 23 h |
| Cutoff minute | :00, :15, :30, :45 |
| Store timezone | Text. Example: Europe/Rome. Leave empty to use the shopper's timezone. |
| Processing days | 0 to 10 |
| Monday | On or off |
| Tuesday | On or off |
| Wednesday | On or off |
| Thursday | On or off |
| Friday | On or off |
| Saturday | On or off |
| Sunday | On or off |
| Carriers deliver on Saturday | On or off |
| Non-shipping dates | Text. One date per line (YYYY-MM-DD). Skipped for shipping and delivery. |

### Country rules

| Setting | Choices |
| --- | --- |
| Default minimum delivery days | 0 to 30 |
| Default maximum delivery days | 0 to 30 |
| Country rules | Text. One rule per line: country codes, colon, delivery days (min-max). Business days after shipping. Uses the shopper's market country. |
| Hide for countries not in the rules | On or off |

### Delivery message

| Setting | Choices |
| --- | --- |
| Message | Text. Use [time], [date], [ship_date], [cutoff] or [country]. |
| Show country line | On or off |
| Country line | Text |
| Countdown label | Text |
| Arrival label | Text |
| Step 1 label | Text |
| Step 2 label | Text |
| Step 3 label | Text |
| Show message under timeline | On or off |
| "Today" label | Text |
| Date format | Thu, 11 Dec, 11 Dec, Thursday, 11 December |
| Show date range (min – max) | On or off |

### Appearance

| Setting | Choices |
| --- | --- |
| Icon | Truck, Clock, Box, Calendar, None |
| Accent color | Colour. Leave empty to use the button color. |
| Text color | Colour |
| Background color | Colour |
| Border color | Colour. Leave empty for an automatic color. |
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
