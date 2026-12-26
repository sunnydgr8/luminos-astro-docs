---
title: "Countdown timer"
description: "A countdown on the product page, to a fixed date, a date saved on the product or the same time every day"
---

<!-- Generated from theme schema. Edit only inside MANUAL markers. -->

A countdown on the product page, to a fixed date, a date saved on the product or the same time every day.

:::tip[Step-by-step guide]
For the full setup, see the [guide](/guides/delivery-countdown/#3-add-the-countdown-timer).
:::

## Where to find it

In the theme editor, open a product page. Under **Product information → Details**, click **Add block** and choose **Countdown timer**.

:::note[Good to know]
Can use product or shop metafields.
:::

## Settings

### Timer

| Setting | Choices |
| --- | --- |
| Timer type | Fixed end date, Product metafield, Daily (same time every day), Scheduled (start and end date), Evergreen (per visitor) |
| Start date | Text. Example: 2027-01-31 18:00, in your store time zone. |
| End date | Text. Example: 2027-01-31 18:00, in your store time zone. |
| Metafield | Text. namespace.key of a product metafield of type Date and time (or Date). Only works where there is a product. |
| If the product has no date | Hide timer, Use end date below |
| Ends every day at | Text |
| Duration hours | 0 to 72 h |
| Duration minutes | 0 min, 5 min, 10 min, 15 min, 20 min, 30 min, 45 min |
| Timer applies to | Each product separately, All products (one timer) |
| Restart after (days) | 0 to 30 d. 0 never restarts. |
| Store timezone | Text. Example: Europe/Rome. Leave empty to use the shopper's timezone. |
| Only show on products on sale | On or off |
| When the timer ends | Hide block, Show message, Show 00:00 |
| End message | Text |
| Show warnings in theme editor | On or off |

### Content

| Setting | Choices |
| --- | --- |
| Style | Boxed digits, Plain digits, Inline text, Pills, Flip cards, Banner, Urgency bar |
| Show as card | On or off |
| Bar start fill | 10 to 100 % |
| Bar duration | 1 hour, 3 hours, 6 hours, 12 hours, 24 hours, 48 hours, 72 hours, 7 days |
| Text | Text. Use [time], [date] or [discount]. Leave [time] out for Boxed digits, Plain digits and Flip cards. |
| Subtext | Text |
| Alignment | Left, Center, Right |
| Days | Show only when 1 or more, Always show (00 when under 1 day), Never show (days added to hours), Never show (hours only, days ignored), Always show as 00 (days ignored). The hours only and always 00 choices hide the real time left. Use them only for the last day. |
| Show seconds | On or off |
| Show unit labels | On or off |
| Unit labels | Text. Comma separated: days, hours, minutes, seconds. |
| Digit size | 14 to 40 px |

### Icon

| Setting | Choices |
| --- | --- |
| Icon | None, Truck, Fast delivery, Package, Plane, Globe, Location pin, Store, Credit card, Price tag and 32 more |
| Icon name | Text. Copy any icon name from the [Lumin icon library](https://lumintheme.com/pages/icons) and paste it here. |
| Image icon | Image |
| Icon style | Outline, Duotone, Filled |
| Icon stroke | 1 to 2.5 px |
| Icon second color | Colour. Leave empty for an automatic color. |
| Icon size | 12 to 40 px |

### Colors

| Setting | Choices |
| --- | --- |
| Accent color | Colour. Leave empty to use the button color. |
| Text on accent | Colour |
| Text color | Colour |
| Background color | Colour |
| Border color | Colour |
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
