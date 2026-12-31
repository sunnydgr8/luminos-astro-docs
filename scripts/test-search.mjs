/** Checks that everyday questions find the right answer. Run: npm run test:search */
import { existsSync, readFileSync } from 'node:fs';
import { answers, commonQuestions, popularGuides } from '../src/search/answers.mjs';
import { ANSWER_SCORE, createMatcher } from '../src/search/match.mjs';

const match = createMatcher(answers);
const cases = {
	'size-chart-selected': ['how to show only size chart to selected products only', 'show size chart only on certain products', 'can i have the size guide on just a few products', 'i want size chart for specific products only'],
	'size-chart-hide': ['how do I hide the size chart on some products', "don't show size chart on some items", 'remove size chart from one product', 'turn off size guide for accessories'],
	'size-chart-add': ['size chart', 'how do I add a size chart?', 'add sizing table', 'sizechart', 'size cahrt'],
	'size-chart-collection': ['different size chart for each collection', 'separate size guide per category'],
	'size-chart-fix': ["size chart doesn't show", 'my size chart is not showing up', 'size guide not appearing'],
	'delivery-only-country': ['how to show delivery days only to australia', 'show shipping estimate only in the UK', 'delivery date only for US', 'only show delivery time for Italy and France'],
	'delivery-per-country': ['How do I set delivery days per country?', 'different shipping time for germany', 'delivery days to canada', 'set delivery time by country'],
	'delivery-add': ['show estimated delivery date', 'delivery estimator', 'when will my order arrive on product page'],
	'delivery-holidays': ['skip holidays in delivery date', 'we dont ship on weekends'],
	'delivery-fix': ['delivery date is wrong', 'cutoff time is wrong'],
	'countdown-product': ['add countdown timer', 'sale timer on product page'],
	'countdown-fix': ['countdown not showing on my store', "timer doesn't work"],
	'announcement-country': ['show announcement bar only in italy', 'top bar message only for germany'],
	'announcement-hide-country': ['hide the announcement bar in france'],
	logo: ['change logo'],
	'announcement-add': ['announcement bar', 'add a bar above the header'],
	'announcement-countdown': ['countdown in announcement bar'],
	'filters-add': ['How do I add filters to my collections?', 'filter by size', 'product filters'],
	'filters-sidebar': ['put filters on the left side', 'filter sidebar'],
	'filters-sort': ['sort products by price', 'change default sort order'],
	'swatches-setup': ['color swatches', 'show colours as circles'],
	'swatches-fix': ['swatch shows wrong color', 'swatch is empty'],
	'bundles-setup': ['How do I set up mix and match bundles?', 'create a bundle', 'build a box'],
	'bundles-discount': ['bundle discount not working at checkout', 'bundle discount is not applied'],
	'quantity-breaks': ['buy 2 get 10% off', 'volume discount', 'quantity breaks', 'bulk pricing discount'],
	fbt: ['frequently bought together', 'upsell on product page', 'fbt'],
	'free-shipping-bar': ['free shipping bar', 'free delivery progress bar'],
	'free-shipping-fix': ['free shipping bar is stuck'],
	'cart-drawer': ['slide out cart', 'cart drawer settings'],
	'cart-notes': ['order note in cart', 'discount field in cart'],
	'discount-app-setup': ['luminos discount builder', 'import from theme'],
	'discount-app-update': ['sync theme with discount app'],
	'gift-wrap': ['gift wrap', 'charge for gift wrapping'],
	'badges-custom': ['add new badge to product', 'bestseller badge'],
	'badges-sale': ['remove sale badge', 'hide sold out badge'],
	'preorder-setup': ['enable pre-order', 'sell products out of stock', 'preorder'],
	'preorder-date': ['show ship date on pre order'],
	'preorder-fix': ['pre-order button not showing'],
	waitlist: ['back in stock notification', 'notify me button', 'waitlist'],
	'low-stock': ['show only 3 left in stock', 'low stock', 'show remaining stock'],
	'sticky-atc': ['sticky add to cart', 'fixed add to cart button on mobile'],
	'template-product': ['how to make a different product page for one product', 'use another layout for my gift sets', 'create new product template'],
	'template-bulk': ['apply template to several products', 'bulk edit theme template'],
	'template-missing': ['my new template does not show in the list', 'template not visible in shopify admin'],
	'sticky-cta': ['add a fixed button to my landing page', 'button bar at the bottom of the page', 'sticky cta'],
	subscriptions: ['subscribe and save', 'sell subscriptions'],
	'subscriptions-fix': ['subscription option is not showing'],
	'reviews-meta': ['lumin reviews', 'meta reviews', 'add customer reviews', 'reviews without an app'],
	'reviews-fix': ['reviews not showing', 'reviews section is empty'],
	'reviews-import': ['import reviews from csv'],
	'reviews-layout': ['change reviews layout', 'show customer photos in reviews'],
	'reviews-questions': ['questions and answers on product page', 'ask a question button'],
	'reviews-publish': ['where do submitted reviews go', 'how to approve a customer review'],
	'popup-setup': ['newsletter popup', 'add email pop-up'],
	'popup-discount': ['discount code in popup'],
	'popup-fix': ['popup opens on every page', 'email popup not showing'],
	tabs: ['product description tabs', 'add shipping and returns tab'],
	accordion: ['collapsible text on product page'],
	'personalise-text': ['engraving on product', 'let customers add a gift message'],
	'personalise-upload': ['let customers upload a photo'],
	siblings: ['link separate color products'],
	'quick-order': ['wholesale order form list', 'quick order'],
	'track-order': ['track my order page', 'order tracking'],
	'custom-form': ['contact form', 'make a custom form'],
	'form-fix': ['contact form not working'],
	quiz: ['product quiz'],
	'faq-section': ['add faq', 'frequently asked questions'],
	'comparison-table': ['compare products table'],
	'before-after': ['before and after images'],
	wishlist: ['wishlist', 'whishlist'],
	'shop-the-look': ['shoppable image with dots', 'shop the look'],
	'video-stories': ['shoppable video', 'add tiktok videos'],
	'nutrition-add': ['how to show calories on a product', 'add nutrition label'],
	'nutrition-per-product': ['different nutrition facts for every product'],
	'anchor-menu': ['how to add a link in menu to a specific part of a page', 'menu link to a section', 'link menu item to faq section', 'jump to a section from the menu'],
	'anchor-id': ['where is anchor id', 'add anchor to a section'],
	'anchor-fix': ['anchor link not working', 'menu link opens the top of the page'],
	'cookie-style': ['cookie banner', 'change cookie popup color'],
	'cookie-fix': ['cookie banner not showing on my store'],
	'card-timer': ['countdown on product cards', 'sale timer on collection page'],
	'card-timer-product': ['different sale end date per product'],
	'deal-card': ['deal of the day'],
	'search-setup': ['customize the search results page'],
	'search-popular': ['add popular searches'],
	'search-empty': ['no results found in search'],
	prelander: ['landing page for facebook ads'],
	'promo-popup': ['promo popup', 'sale popup'],
	'promo-popup-dates': ['schedule a popup'],
	'exit-offer': ['exit intent popup', 'popup when leaving'],
	'card-tags': ['show product tags on cards'],
	'card-tags-fix': ['product tags not showing on cards'],
	'scroll-to-top': ['back to top button', 'scroll to top'],
	'icon-style': ['filled icons', 'change icon style'],
	'hide-products': ['hide a product from search', 'hide product from collection'],
	'store-locator': ['store locator', 'show shops on a map'],
	'store-stock': ['in store availability', 'show stock per location'],
	'header-pickup': ['pickup button in header'],
	'quick-add': ['quick add button', 'quick shop button on collection page'],
	'quick-add-style': ['quick add popup style'],
	'quick-add-after': ['go to cart after quick add'],
	'header-layout': ['change header layout'],
	'header-transparent': ['transparent header', 'sticky header'],
	'footer': ['edit footer', 'payment icons in footer'],
	'mega-menu': ['mega menu', 'dropdown menu in header'],
	'quantity-breaks-checkout': ['quantity discount missing at checkout', 'free gift is charged at checkout'],
	'quantity-breaks-gift': ['buy 2 get a free gift', 'unlock free gifts'],
	'fbt-per-product': ['different bundle per product', 'cross sells metafield'],
	'fbt-discount': ['frequently bought together discount not working'],
	'siblings-missing': ['sibling products not showing'],
	'siblings-label': ['sibling shows full product title'],
	'mega-menu-fix': ['mega menu not showing', 'wrong menu opens'],
	'menu-badge': ['sale badge in menu', 'highlight a menu link'],
	'fonts-custom': ['upload my own font', 'custom font'],
	'fonts-change': ['change font', 'change text size'],
	'pricing-tiers': ['pricing table'],
	'waitlist-list': ['where do I find waitlist emails'],
	'cost-per-use': ['show price per use'],
	ingredients: ['ingredient list'],
	'how-to-use': ['show usage steps', 'how to use section'],
	colours: ['change button color', 'change theme colors'],
	animations: ['turn off animations'],
	install: ['install theme', 'how to upload the theme zip'],
	activate: ['where is my license key', 'where is my activation key', 'activate theme'],
	'activate-fix': ['license key not working', 'activation key not working'],
	'dash-signup': ['how do I make a lumintheme account', 'sign up for the dashboard'],
	'dash-password': ['I forgot my lumintheme password', 'reset dashboard password'],
	'dash-download': ['where can I download my theme', 'download theme zip'],
	'dash-demo': ['how to get demo products', 'store look like the demo'],
	'dash-move': ['transfer my license to a new store', 'move theme licence to another shop'],
	'dash-update': ['how to update my theme', 'upgrade theme to latest version'],
	'dash-ticket': ['how do I contact support', 'report a theme bug'],
	'dash-idea': ['request new feature for the theme', 'suggest new section'],
};
/** Nothing in the docs answers these, so no answer should show. */
const none = ['how to print shipping labels', 'cancel my shopify plan', 'connect google analytics', 'tax settings for italy', 'refund an order', 'pizza', 'translate my store to french', 'how to', 'change my domain', 'add staff account', 'instagram feed', 'blog comments', 'custom css', 'whatsapp chat button', 'add to cart not working', 'hide delivery date for usa', 'show different price per country', 'checkout page customization', 'add instagram', 'hide price', 'how to remove the announcement bar'];

let bad = 0;
let total = 0;
for (const [id, questions] of Object.entries(cases)) {
	for (const q of questions) {
		total++;
		const [top, second] = match(q);
		if (top?.answer.id !== id || top.score < ANSWER_SCORE) {
			bad++;
			const want = match(q).find((r) => r.answer.id === id);
			console.log(`✗ "${q}"\n    want ${id} ${want?.score.toFixed(2) ?? '-'}; got ${top?.answer.id} ${top?.score.toFixed(2)}, ${second?.answer.id} ${second?.score.toFixed(2)}`);
		}
	}
}
for (const q of none) {
	total++;
	const [top] = match(q);
	if (top && top.score >= ANSWER_SCORE) {
		bad++;
		console.log(`✗ "${q}" should have no answer; got ${top.answer.id} ${top.score.toFixed(2)}`);
	}
}
for (const a of answers) {
	total++;
	if (!cases[a.id]) console.log(`  no test question for ${a.id}`);
	if (match(a.title.replace('{country}', 'Australia'))[0]?.answer.id !== a.id) {
		bad++;
		console.log(`✗ the title "${a.title}" finds another answer`);
	}
}
if (existsSync('dist/index.html')) {
	const urls = [...answers.map((a) => a.url), ...popularGuides.map((g) => g.url)];
	for (const url of urls) {
		total++;
		const [path, hash] = url.split('#');
		const file = `dist${path}index.html`;
		if (!existsSync(file) || (hash && !readFileSync(file, 'utf8').includes(`id="${hash}"`))) {
			bad++;
			console.log(`✗ broken link ${url}`);
		}
	}
} else console.log('  dist/ not found, so links were not checked. Run npm run build first.');
for (const c of commonQuestions) if (!answers.some((a) => a.id === c.id)) (bad++, console.log(`✗ unknown answer ${c.id}`));
console.log(`${total - bad} of ${total} checks passed`);
process.exit(bad ? 1 : 0);
