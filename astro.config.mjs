// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
// Written by `npm run generate`.
import reference from './src/data/reference.json' with { type: 'json' };

// Permanent addresses used by the links in the theme editor, such as /help/coupon/.
const help = Object.fromEntries(Object.entries(reference.help).map(([name, { url }]) => [`/help/${name}`, url]));

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.lumintheme.com',
	redirects: {
		'/guides/lumin-kit-reviews': '/guides/lumin-reviews/',
		'/guides/meta-reviews': '/guides/lumin-reviews/',
		'/sections/lumin-review': '/sections/lumin-reviews/',
		...reference.redirects,
		...help,
	},
	integrations: [
		starlight({
			title: 'LuminOS Docs',
			description: 'Tutorials and reference for the LuminOS Shopify theme by Lumintheme',
			favicon: '/favicon.svg',
			head: [
				{ tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '48x48' } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon-180.png' } },
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#0A0A0B' } },
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.lumintheme.com/og-image.png' } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
				{ tag: 'meta', attrs: { name: 'twitter:image', content: 'https://docs.lumintheme.com/og-image.png' } },
			],
			logo: {
				light: './src/assets/logo-light.svg',
				dark: './src/assets/logo-dark.svg',
				alt: 'LuminTheme',
				replacesTitle: true,
			},
			social: [
				{ icon: 'external', label: 'Website', href: 'https://lumintheme.com' },
				{ icon: 'discord', label: 'Community', href: 'https://dashboard.lumintheme.com/community' },
			],
			customCss: ['./src/styles/custom.css'],
			components: {
				Pagination: './src/components/Pagination.astro',
				Search: './src/components/Search.astro',
			},
			sidebar: [
				{
					label: 'Getting started',
					items: [
						{ label: 'Introduction', slug: 'introduction' },
						{ label: 'Your dashboard', slug: 'getting-started/dashboard' },
						{ label: 'Install', slug: 'getting-started/install' },
						{ label: 'Activate your theme', slug: 'getting-started/activation' },
						{ label: 'Theme editor', slug: 'getting-started/theme-editor' },
						{ label: 'Theme settings', slug: 'getting-started/theme-settings' },
					],
				},
				{
					label: 'Guides',
					items: [
						{ label: 'Mix and match bundles', slug: 'guides/mix-and-match-bundles' },
						{ label: 'Lumin Discount App', slug: 'guides/lumin-discount-app' },
						{ label: 'Lumin Reviews', slug: 'guides/lumin-reviews' },
						{ label: 'Quantity breaks', slug: 'guides/quantity-breaks' },
						{ label: 'Frequently bought together', slug: 'guides/frequently-bought-together' },
						{ label: 'Header and footer', slug: 'guides/header-footer' },
						{ label: 'Mega menu', slug: 'guides/mega-menu' },
						{ label: 'Cart drawer', slug: 'guides/cart-drawer' },
						{ label: 'Quick add popup', slug: 'guides/quick-add' },
						{ label: 'Product card tags, scroll to top and icons', slug: 'guides/card-tags-scroll-icons' },
						{ label: 'Hide products and collections', slug: 'guides/hide-products' },
						{ label: 'Store locator and stock in stores', slug: 'guides/store-locator' },
						{ label: 'Sibling products', slug: 'guides/sibling-products' },
						{ label: 'Product badges', slug: 'guides/product-badges' },
						{ label: 'Size chart', slug: 'guides/size-chart' },
						{ label: 'Prelander pages', slug: 'guides/prelander-pages' },
						{ label: 'Pre-order', slug: 'guides/pre-order' },
						{ label: 'Subscriptions', slug: 'guides/subscriptions' },
						{ label: 'Waitlist', slug: 'guides/waitlist' },
						{ label: 'Colour swatches', slug: 'guides/swatches' },
						{ label: 'Delivery estimator and countdown', slug: 'guides/delivery-countdown' },
						{ label: 'Product personalisation', slug: 'guides/personalisation' },
						{ label: 'Email popup', slug: 'guides/email-popup' },
						{ label: 'Promo popup and exit offer', slug: 'guides/promo-popup' },
						{ label: 'Custom forms and order tracking', slug: 'guides/forms-track-order' },
						{ label: 'Product quiz', slug: 'guides/product-quiz' },
						{ label: 'Cost per use, low stock and sticky add to cart', slug: 'guides/product-page-extras' },
						{ label: 'Product tabs, accordions and disclosures', slug: 'guides/product-tabs' },
						{ label: 'Comparison slider and wishlist', slug: 'guides/comparison-wishlist' },
						{ label: 'Ingredient explorer', slug: 'guides/ingredient-explorer' },
						{ label: 'Shop the look and product hotspots', slug: 'guides/shop-the-look' },
						{ label: 'Comparison table', slug: 'guides/comparison-table' },
						{ label: 'Pricing tiers', slug: 'guides/pricing-tiers' },
						{ label: 'Colours, fonts and animations', slug: 'guides/theme-styling' },
						{ label: 'Video stories', slug: 'guides/video-stories' },
						{ label: 'Announcement bar', slug: 'guides/announcement-bar' },
						{ label: 'FAQ section', slug: 'guides/lumin-faq' },
						{ label: 'Scroll story', slug: 'guides/scroll-story' },
						{ label: 'Quick order list', slug: 'guides/quick-order-list' },
						{ label: 'Results timeline', slug: 'guides/results-timeline' },
						{ label: 'Social proof sections', slug: 'guides/social-proof' },
						{ label: 'Founder note', slug: 'guides/founder-note' },
						{ label: 'How to use', slug: 'guides/how-to-use' },
						{ label: 'Collection filters and sorting', slug: 'guides/collection-filters' },
						{ label: 'Search page', slug: 'guides/search-page' },
						{ label: 'Sale timer on product cards', slug: 'guides/sale-timer-cards' },
						{ label: 'Nutrition facts', slug: 'guides/nutrition-facts' },
						{ label: 'Cookie banner', slug: 'guides/cookie-banner' },
						{ label: 'Link to part of a page', slug: 'guides/menu-anchor-links' },
						{ label: 'Sticky CTA bar', slug: 'guides/sticky-cta-bar' },
						{ label: 'Page and product templates', slug: 'guides/page-templates' },
					],
				},
				{
					label: 'Sections',
					collapsed: true,
					items: reference.sections,
				},
				{
					label: 'Blocks',
					collapsed: true,
					items: reference.blocks,
				},
				{
					label: 'Troubleshooting',
					items: [{ label: 'Common issues', slug: 'troubleshooting/common-issues' }],
				},
				{
					label: 'Changelog',
					items: [{ label: 'Changelog', slug: 'changelog' }],
				},
			],
		}),
	],
});
