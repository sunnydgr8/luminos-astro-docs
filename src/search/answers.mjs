/**
 * Written answers for the docs search.
 *
 * To add one: copy an entry, keep the facts the same as the guide it links to, and list a few
 * ways people might ask in `asks`. Then run `npm run test:search`.
 *
 * - `title`  the answer's heading
 * - `url`    the exact guide section ("Go to this step")
 * - `page`   the small line under the title in lists
 * - `steps`  short steps; **double stars** make a setting name bold
 * - `note`   optional line under the steps
 * - `asks`   other wordings. Filler words ("how do I") aren't needed.
 *
 * {country} and {code} are filled in when a question names a country.
 */
const G = '/guides/';

export const answers = [
	// Size chart
	{
		id: 'size-chart-selected',
		title: 'Show a size chart on selected products only',
		url: G + 'size-chart/#one-chart-for-every-product',
		page: 'Size chart guide',
		steps: [
			'Open the **Size chart** block on your product page and add your table under **Fallback chart content**.',
			'Set **Show fallback on** to selected products, or selected collections.',
			'Pick them in the **Products** or **Collections** picker underneath, then save.',
		],
		note: 'Products with their own chart, or one from a collection, still show it.',
		asks: ['size chart only on some products', 'size chart for specific products', 'size guide for one product', 'limit size chart to certain products', 'size chart selected collections only'],
	},
	{
		id: 'size-chart-hide',
		title: 'Hide the size chart on some products',
		url: G + 'size-chart/#one-chart-for-every-product',
		page: 'Size chart guide',
		steps: [
			'Open the **Size chart** block on your product page.',
			'Set **Show fallback on** to everything except selected products.',
			'Pick the products to leave out in the **Products** picker, then save.',
		],
		note: 'This hides the chart typed into the block. A product with its own chart, or one from a collection, still shows it.',
		asks: ['hide size chart', 'remove size chart from product', 'exclude products from size chart', 'turn off size chart on some products'],
	},
	{
		id: 'size-chart-add',
		title: 'Add a size chart',
		url: G + 'size-chart/#5-add-the-size-chart-block-to-the-product-page',
		page: 'Size chart guide, step 5',
		steps: [
			'In the theme editor, open a product template. Under **Product information → Details**, click **Add block** and choose **Size chart**.',
			'For one chart on every product, type your table into **Fallback chart content**.',
			'Check **Show fallback on**, then save.',
		],
		note: 'Replace the sample table before you save. For different charts, follow the guide from step 1.',
		asks: ['size chart', 'size guide', 'sizing table', 'add size chart to product page', 'one size chart for every product', 'size chart for all products'],
	},
	{
		id: 'size-chart-collection',
		title: 'Use a different size chart for each collection',
		url: G + 'size-chart/#4-attach-charts-to-collections-and-products',
		page: 'Size chart guide, step 4',
		steps: [
			'Create your charts and the size chart metafield (steps 1 to 3 of the guide).',
			'In **Products → Collections**, open a collection and scroll to **Metafields**.',
			'Pick the chart in **Size chart**, then save.',
		],
		note: 'For an exception, pick a chart on the product itself. It always wins over the collection’s chart.',
		asks: ['size chart per collection', 'different size charts', 'multiple size charts', 'assign size chart to collection'],
	},
	{
		id: 'size-chart-fix',
		title: 'Fix a size chart that doesn’t show',
		url: G + 'size-chart/#troubleshooting',
		page: 'Size chart guide, troubleshooting',
		steps: [
			'Check the **Size chart** block is on the template the product uses.',
			'Check the product or its collection has a chart, or that **Show fallback on** includes the product.',
			'If the sample chart shows instead, check the metafield is exactly `custom.size_chart` and a chart is selected.',
		],
		asks: ['size chart not showing', 'size chart missing', 'size chart does not appear', 'wrong size chart shows'],
	},

	// Delivery and countdown
	{
		id: 'delivery-only-country',
		title: 'Show delivery days only to {country}',
		fallbackTitle: 'Show delivery days only in some countries',
		url: G + 'delivery-countdown/#2-set-delivery-days-per-country',
		page: 'Delivery estimator guide, step 2',
		steps: [
			'Open the **Delivery estimator** block in the theme editor.',
			'In **Country rules**, type **{code}: 5-8** with your own delivery days.',
			'Turn on **Hide for countries not in the rules**, then save.',
		],
		asks: ['delivery days only to country', 'delivery estimate only for country', 'show delivery estimator only in some countries', 'shipping days only for country'],
	},
	{
		id: 'delivery-per-country',
		title: 'Set delivery days for each country',
		url: G + 'delivery-countdown/#2-set-delivery-days-per-country',
		page: 'Delivery estimator guide, step 2',
		steps: [
			'Open the **Delivery estimator** block in the theme editor.',
			'In **Country rules**, add one line per country or group, such as **IT: 1-2** or **US, CA: 5-8**.',
			'Save, then check the date on the product page.',
		],
		note: 'Other countries use the default minimum and maximum delivery days.',
		asks: ['delivery days per country', 'different delivery time by country', 'delivery days to country', 'shipping time for country', 'country rules'],
	},
	{
		id: 'delivery-add',
		title: 'Show an estimated delivery date',
		url: G + 'delivery-countdown/#1-add-the-delivery-estimator',
		page: 'Delivery estimator guide, step 1',
		steps: [
			'In the theme editor, open a product page. Under **Product information → Details**, click **Add block** and choose **Delivery estimator**.',
			'Set your **Cutoff hour**, **Store timezone** and **Shipping days**.',
			'Drag it above **Buy buttons**, then save.',
		],
		note: 'The timezone is Europe/Rome until you change it.',
		asks: ['delivery date on product page', 'delivery estimator', 'delivery estimate', 'get it by date', 'arrives by', 'when will it arrive', 'order within cutoff time', 'delivery days'],
	},
	{
		id: 'delivery-holidays',
		title: 'Skip holidays and weekends in the delivery date',
		url: G + 'delivery-countdown/#1-add-the-delivery-estimator',
		page: 'Delivery estimator guide, step 1',
		steps: [
			'Open the **Delivery estimator** block in the theme editor.',
			'Under **Shipping days**, choose the weekdays you send parcels.',
			'In **Non-shipping dates**, type each holiday on its own line as YYYY-MM-DD, then save.',
		],
		asks: ['holidays delivery estimate', 'non shipping dates', 'no delivery on weekend', 'saturday delivery', 'closed days shipping'],
	},
	{
		id: 'delivery-fix',
		title: 'Fix a wrong delivery date or cutoff time',
		url: G + 'delivery-countdown/#troubleshooting',
		page: 'Delivery estimator guide, troubleshooting',
		steps: [
			'Set **Store timezone** in the Delivery estimator block to your own timezone.',
			'Check **Cutoff hour**. The sample template uses 5 in the morning.',
			'Check **Country rules** has text you typed. The grey example text does nothing.',
		],
		asks: ['delivery date wrong', 'country rules not working', 'delivery countdown off by hours', 'wrong cutoff time'],
	},
	{
		id: 'countdown-product',
		title: 'Add a countdown timer to a product',
		url: G + 'delivery-countdown/#3-add-the-countdown-timer',
		page: 'Delivery and countdown guide, step 3',
		steps: [
			'On a product page in the theme editor, click **Add block** under **Details** and choose **Countdown timer**.',
			'Choose a **Timer type** and enter its date.',
			'For a sale, turn on **Only show on products on sale**, then save.',
		],
		asks: ['countdown timer', 'sale countdown on product page', 'timer for sale', 'urgency timer', 'countdown only on sale products'],
	},
	{
		id: 'countdown-fix',
		title: 'Fix a countdown that doesn’t show in the store',
		url: G + 'delivery-countdown/#troubleshooting',
		page: 'Delivery and countdown guide, troubleshooting',
		steps: [
			'Check the end date hasn’t passed. Write it as YYYY-MM-DD HH:MM.',
			'If **Only show on products on sale** is on, the product needs a compare-at price.',
			'With the **Product metafield** type, the product needs its own date.',
		],
		note: 'The theme editor always shows the timer, even when your store hides it.',
		asks: ['countdown not showing', 'timer missing on live store', 'countdown timer does not work'],
	},

	// Announcement bar
	{
		id: 'announcement-country',
		title: 'Show an announcement only to {country}',
		fallbackTitle: 'Show an announcement only in some countries',
		url: G + 'announcement-bar/#3-show-a-message-in-some-countries-only',
		page: 'Announcement bar guide, step 3',
		steps: [
			'Open the **Announcement** block in the theme editor.',
			'Under **Who sees it**, set **Countries** to **Only these countries**.',
			'Type **{code}** in **Country codes**, then save.',
		],
		note: 'The theme editor shows every message. Preview your store and switch country to check it.',
		asks: ['announcement bar only for country', 'announcement message per country', 'top bar by country', 'banner only in country'],
	},
	{
		id: 'announcement-hide-country',
		title: 'Hide an announcement in {country}',
		fallbackTitle: 'Hide an announcement in some countries',
		url: G + 'announcement-bar/#3-show-a-message-in-some-countries-only',
		page: 'Announcement bar guide, step 3',
		steps: [
			'Open the **Announcement** block in the theme editor.',
			'Under **Who sees it**, set **Countries** to **All except these**.',
			'Type **{code}** in **Country codes**, then save.',
		],
		asks: ['hide announcement bar in country', 'remove announcement message for country', 'exclude country from announcement'],
	},
	{
		id: 'announcement-add',
		title: 'Add an announcement bar message',
		url: G + 'announcement-bar/#1-add-a-message-for-each-offer',
		page: 'Announcement bar guide, step 1',
		steps: [
			'In the theme editor, open **Announcement bar** in the **Header** group.',
			'Click **Add block → Announcement** for each message, then fill in **Text** and **Link**.',
			'Pick a **Layout**, such as rotating or scrolling, then save.',
		],
		asks: ['announcement bar', 'top bar message', 'promo bar', 'bar above header', 'scrolling announcement', 'rotating messages', 'marquee'],
	},
	{
		id: 'announcement-countdown',
		title: 'Add a countdown to the announcement bar',
		url: G + 'announcement-bar/#2-add-a-countdown-to-a-message',
		page: 'Announcement bar guide, step 2',
		steps: [
			'In the message **Text**, type **[timer]** where the countdown should go.',
			'Under **Schedule and countdown**, set **Stop showing on** to the end date and time.',
			'Set the bar’s **Store timezone** to your own, then save.',
		],
		asks: ['countdown in announcement bar', 'timer in top bar', 'schedule announcement', 'start and stop date for message', 'sale ends in timer bar'],
	},

	// Collection filters and search
	{
		id: 'filters-add',
		title: 'Add filters to your collections',
		url: G + 'collection-filters/#1-choose-the-filters',
		page: 'Collection filters guide, step 1',
		steps: [
			'Install Shopify’s free **Search & Discovery** app.',
			'Open **Search & Discovery › Filters**, click **Add filter** and pick a **Source**, such as a product option.',
			'Save. The filters show in the **Filtering and sorting** block on your collection pages.',
		],
		asks: ['collection filters', 'filter products', 'filter by colour size price', 'product filtering', 'search and discovery filters', 'filters on collection page'],
	},
	{
		id: 'filters-sidebar',
		title: 'Move the filters into a sidebar',
		url: G + 'collection-filters/#6-bar-sidebar-or-drawer',
		page: 'Collection filters guide, step 6',
		steps: [
			'In the theme editor, open the **Collections** template and click **Filtering and sorting**.',
			'Set **Direction** to **Vertical**.',
			'Save.',
		],
		note: 'On phones, the filters open in a drawer with either setting.',
		asks: ['filter sidebar', 'vertical filters', 'filters on the left side', 'side filters collection'],
	},
	{
		id: 'filters-sort',
		title: 'Let shoppers sort a collection',
		url: G + 'collection-filters/#5-sorting-and-grid-size',
		page: 'Collection filters guide, step 5',
		steps: [
			'In the theme editor, open the **Collections** template and click **Filtering and sorting**.',
			'Turn on **Sorting**. Turn on **Grid layout control** too if shoppers should change the grid size.',
			'Save. The default order comes from the collection’s **Sort** setting in Shopify admin.',
		],
		asks: ['sort products', 'sorting menu', 'change product order in collection', 'default sort order', 'grid size switch'],
	},

	// Swatches
	{
		id: 'swatches-setup',
		title: 'Show colours as swatches',
		url: G + 'swatches/#1-pick-the-swatch-type',
		page: 'Colour swatches guide, step 1',
		steps: [
			'In the theme editor, open **Theme settings → Swatches** and pick a **Swatch type**.',
			'Check your option’s name is listed in **Color option name**.',
			'Save. The swatches show on product pages and product cards.',
		],
		asks: ['colour swatches', 'color dots', 'variant colours on product card', 'swatches from variant image', 'show colour options as circles'],
	},
	{
		id: 'swatches-fix',
		title: 'Fix a swatch with the wrong colour',
		url: G + 'swatches/#3-fix-colours-with-the-custom-colour-map',
		page: 'Colour swatches guide, step 3',
		steps: [
			'Open **Theme settings → Swatches**.',
			'In **Custom color map**, add one line per colour, such as **Lavender Mist: #967bb6**.',
			'Match the option value’s spelling exactly, then save.',
		],
		asks: ['swatch wrong colour', 'swatch empty', 'swatch white', 'swatch not showing', 'custom colour map', 'swatches not working'],
	},

	// Bundles and discounts
	{
		id: 'bundles-setup',
		title: 'Set up mix and match bundles',
		url: G + 'mix-and-match-bundles/#2-add-the-lumin-bundle-builder-section',
		page: 'Mix and match bundles guide, step 2',
		steps: [
			'On your bundle page in the theme editor, click **Add section** and choose **Lumin bundle builder**.',
			'Add a **Bundle tier** block for each discount level.',
			'Under **Products**, choose a collection or a product list.',
			'Install the **Lumin Discount App** so the discount applies at checkout.',
		],
		asks: ['mix and match bundle', 'create a bundle', 'bundle builder', 'build your own box', 'product bundles', 'bundle page'],
	},
	{
		id: 'bundles-discount',
		title: 'Fix a bundle discount that’s missing at checkout',
		url: '/troubleshooting/common-issues/#bundle-discount-not-applying-at-checkout',
		page: 'Common issues',
		steps: [
			'Check the **Lumin Discount App** is installed and turned on.',
			'Match the discount levels in the app to your **Bundle tier** blocks.',
			'Check no automatic Shopify discount is overriding it.',
		],
		asks: ['bundle discount not working', 'discount not applied at checkout', 'bundle full price at checkout', 'lumin discount app'],
	},
	{
		id: 'quantity-breaks',
		title: 'Add quantity breaks to a product',
		url: G + 'quantity-breaks/#1-add-the-block',
		page: 'Quantity breaks guide',
		steps: [
			'On a product page in the theme editor, add the **Quantity breaks** block above **Buy buttons**.',
			'Set **Quantity** and **Discount** on each **Quantity break** option.',
			'Import the block in the Lumin Discount App, so checkout gives the same discount.',
			'Place a test order.',
		],
		asks: ['quantity breaks', 'volume discount', 'buy more save more', 'buy 2 get 10% off', 'multi buy offer', 'buy more pay less', 'bulk discount', 'discount when buying more items'],
	},
	{
		id: 'quantity-breaks-checkout',
		title: 'Fix a quantity discount missing at checkout',
		url: G + 'quantity-breaks/#6-make-the-discount-real-at-checkout',
		page: 'Quantity breaks guide',
		steps: [
			'The theme only shows the offer. The Lumin Discount App applies it at checkout.',
			'In the app, choose **Import from theme**, then **Quantity breaks**.',
			'Check the tiers, gifts and **Product eligibility**, then save and place a test order.',
		],
		asks: ['quantity discount not applied at checkout', 'checkout charges full price', 'quantity break price wrong at checkout', 'free gift is charged'],
	},
	{
		id: 'quantity-breaks-gift',
		title: 'Add a free gift when customers buy more',
		url: G + 'quantity-breaks/#3-add-free-gifts-or-unlocks',
		page: 'Quantity breaks guide',
		steps: [
			'In a **Quantity break** option, turn on **Auto-add** under **Free gift** and pick the product.',
			'Or add **Product unlocks** and set **Unlock at** on each gift.',
			'Add the same gift in the Lumin Discount App, so it’s free at checkout.',
		],
		asks: ['buy 2 get a free gift', 'unlock free gifts', 'gift with purchase', 'free gift product'],
	},
	{
		id: 'fbt',
		title: 'Add frequently bought together',
		url: G + 'frequently-bought-together/#2-choose-the-products',
		page: 'Frequently bought together guide',
		steps: [
			'On a product page in the theme editor, add the **Frequently bought** block.',
			'Pick up to 3 **Bundle products**, or type a **Products metafield** for a different set on each product.',
			'Choose which product pages show it, then save.',
		],
		asks: ['frequently bought together', 'cross sell on product page', 'add on products', 'upsell', 'related products bought together'],
	},
	{
		id: 'fbt-per-product',
		title: 'Show a different bundle on each product',
		url: G + 'frequently-bought-together/#different-products-per-product',
		page: 'Frequently bought together guide',
		steps: [
			'Create a product metafield with the key **custom.cross_sells** and the type list of products.',
			'Fill it in on each product.',
			'In the block, leave **Bundle products** empty and type **custom.cross_sells** in **Products metafield**.',
		],
		asks: ['different bundle per product', 'cross sells metafield', 'same bundle on every product'],
	},
	{
		id: 'fbt-discount',
		title: 'Give a bundle discount at checkout',
		url: G + 'frequently-bought-together/#5-add-a-bundle-discount',
		page: 'Frequently bought together guide',
		steps: [
			'Turn on **Enable bundle discount** and set **Discount type** to **Percentage**.',
			'Import the block in the Lumin Discount App. The theme only shows the lower price.',
			'Check the products and percentage, then place a test order.',
		],
		asks: ['frequently bought together discount', 'frequently bought full price at checkout'],
	},
	{
		id: 'pricing-tiers',
		title: 'Show bundles side by side with pricing tiers',
		url: G + 'pricing-tiers/#1-add-the-section-and-its-tabs',
		page: 'Pricing tiers guide, step 1',
		steps: [
			'In the theme editor, click **Add section** and choose **Pricing tiers**.',
			'Open the **Pricing tier** blocks and fill in each card.',
			'For a discount, create the code in **Discounts**, then type the same code on the tier.',
		],
		asks: ['pricing tiers', 'pricing table', 'price plans', 'compare bundles prices'],
	},

	// Cart
	{
		id: 'free-shipping-bar',
		title: 'Add a free shipping bar to the cart',
		url: G + 'cart-drawer/#3-set-up-the-rewards-bar',
		page: 'Cart drawer guide',
		steps: [
			'In the theme editor, open **Overlay group → Cart drawer**, select **Header** or **Body**, and add the **Rewards bar** block.',
			'Set **Reward type** to **Ship** and enter the **Amount to reach**.',
			'In Shopify, create a free shipping rate with the same minimum order.',
		],
		asks: ['free shipping bar', 'rewards bar', 'free shipping progress', 'free shipping goal', 'spend more for free shipping', 'free shipping threshold', 'gift at a cart total'],
	},
	{
		id: 'free-shipping-fix',
		title: 'Fix a free shipping bar that never fills up',
		url: '/troubleshooting/common-issues/#rewards-bar-never-completes',
		page: 'Common issues',
		steps: [
			'Open **Settings → Shipping** in Shopify admin and check your rates.',
			'Set the bar’s goal amounts to the same numbers.',
			'Check the currency too, because it can change the total.',
		],
		asks: ['free shipping bar not working', 'free shipping bar stuck', 'free shipping bar wrong'],
	},
	{
		id: 'cart-drawer',
		title: 'Set up the cart drawer',
		url: G + 'cart-drawer/#1-turn-on-the-drawer',
		page: 'Cart drawer guide',
		steps: [
			'In **Theme settings → Cart**, set **Type** to **Drawer**.',
			'Open **Overlay group → Cart drawer** and keep **"Add to cart" auto-opens drawer** on.',
			'Add blocks to its **Header**, **Body** and **Footer**, then save.',
		],
		asks: ['cart drawer', 'slide out cart', 'side cart', 'mini cart', 'cart recommendations'],
	},
	{
		id: 'cart-notes',
		title: 'Show order notes or a discount field in the cart',
		url: G + 'cart-drawer/#4-set-up-the-footer',
		page: 'Cart drawer guide',
		steps: [
			'In the theme editor, open **Overlay group → Cart drawer** and select **Footer**.',
			'Turn on **Allow note to seller** or **Allow discounts in cart**.',
			'For instalments, turn on **Installments**, then save.',
		],
		asks: ['cart notes', 'order note in cart', 'discount field in cart', 'promo code box in cart', 'installments in cart'],
	},
	{
		id: 'discount-app-setup',
		title: 'Make theme discounts work at checkout',
		url: G + 'lumin-discount-app/#2-import-it-into-the-app',
		page: 'Lumin Discount App guide',
		steps: [
			'Install **LuminOS Discount Builder** and save your offer in the theme.',
			'In the app, choose **Import from theme**, then the offer type, theme and block.',
			'Click **Apply settings**, check the form, then click **Activate discount**.',
			'Test the offer up to checkout.',
		],
		asks: ['lumin discount app', 'luminos discount builder', 'import from theme', 'discount shows on product page but not at checkout'],
	},
	{
		id: 'discount-app-update',
		title: 'Update a discount after changing the offer in the theme',
		url: G + 'lumin-discount-app/#after-you-change-an-offer-in-the-theme',
		page: 'Lumin Discount App guide',
		steps: [
			'Save the theme, then open the existing discount in the app.',
			'Choose **Import from theme** and apply the block again.',
			'Check the gifts and **Product eligibility**, then click **Save**.',
		],
		asks: ['sync theme with discount app', 'changed discount in theme but checkout is old', 'import offer again'],
	},
	{
		id: 'gift-wrap',
		title: 'Offer gift wrapping for a fee',
		url: G + 'personalisation/#3-charge-for-personalisation',
		page: 'Personalisation guide, step 3',
		steps: [
			'Create a product such as “Gift wrapping” and set its price.',
			'On your product page, add a **Special instructions** block and set **Input type** to **Checkbox**.',
			'Under **Price add-on**, choose your product as the **Fee product**, then save.',
		],
		note: 'The cart drawer has its own gift wrap option too, in Theme settings → Cart.',
		asks: ['gift wrap', 'gift wrapping option', 'charge for gift wrap'],
	},

	// Badges
	{
		id: 'badges-custom',
		title: 'Add your own product badges',
		url: G + 'product-badges/#1-create-the-product-badge-metaobject',
		page: 'Product badges guide, step 1',
		steps: [
			'Create a **Product badge** metaobject in **Settings → Metafields and metaobjects**.',
			'Add one entry per badge, such as New or Bestseller.',
			'Add the **Product badges** metafield to products, using the key `custom.product_badges`.',
			'Open a product and pick its badges.',
		],
		asks: ['product badges', 'new badge', 'bestseller label', 'custom labels on products', 'product tag sticker'],
	},
	{
		id: 'badges-sale',
		title: 'Show or hide the sale and sold out badges',
		url: G + 'product-badges/#badges-that-work-without-setup',
		page: 'Product badges guide',
		steps: [
			'In the theme editor, open **Theme settings → Badges**.',
			'Turn **Show sale savings badge** and **Show sold out badge** on or off.',
			'Choose percent, amount or a sale label in **Savings display**, then save.',
		],
		asks: ['sale badge', 'sold out badge', 'hide sale badge', 'remove sold out label', 'savings percentage on product', 'discount percentage on product card'],
	},

	// Pre-order, waitlist, stock
	{
		id: 'preorder-setup',
		title: 'Put a product on pre-order',
		url: G + 'pre-order/#1-put-the-product-on-pre-order',
		page: 'Pre-order guide, step 1',
		steps: [
			'Open the product in Shopify admin and check inventory tracking is on.',
			'Set the available quantity to **0**.',
			'Turn on **Sell when out of stock**, then save.',
		],
		note: 'The button changes to Pre-order by itself.',
		asks: ['pre-order', 'preorder button', 'sell before stock arrives', 'sell out of stock product', 'back order', 'coming soon product', 'allow buying when stock is 0', 'continue selling at zero stock'],
	},
	{
		id: 'preorder-date',
		title: 'Show a ship date on pre-orders',
		url: G + 'pre-order/#2-add-the-ship-date-metafields',
		page: 'Pre-order guide, step 2',
		steps: [
			'Create a product metafield with the type **Date** and the key `custom.preorder_ship_date`.',
			'Open the product and pick the date.',
			'Add the **Pre-order message** block above **Buy buttons**, then save.',
		],
		note: 'Shopify suggests a different key. Change it before you save, because you can’t edit it later.',
		asks: ['pre-order ship date', 'preorder shipping date', 'expected ship date', 'pre-order message', 'preorder date not showing'],
	},
	{
		id: 'preorder-fix',
		title: 'Fix a pre-order button that doesn’t show',
		url: G + 'pre-order/#troubleshooting',
		page: 'Pre-order guide, troubleshooting',
		steps: [
			'If the button says **Add to cart**, check the quantity is 0 or less and tracking is on.',
			'If it says **Sold out**, turn on **Sell when out of stock**.',
			'Check the variant that’s selected, because each one has its own stock.',
		],
		asks: ['pre-order button not showing', 'preorder says sold out', 'preorder not working'],
	},
	{
		id: 'waitlist',
		title: 'Add a “Notify me” waitlist button',
		url: G + 'waitlist/#1-add-the-waitlist-button',
		page: 'Waitlist guide, step 1',
		steps: [
			'Open the page in the theme editor, click **Add block** and choose **Waitlist button**.',
			'Change the button **Label**, for example to “Notify me”.',
			'Rewrite the sample popup text, then save.',
		],
		note: 'The button shows whether or not the product is in stock, and you send the emails yourself.',
		asks: ['waitlist', 'notify me button', 'back in stock alert', 'email when back in stock', 'sold out sign up'],
	},
	{
		id: 'waitlist-list',
		title: 'Find and email your waitlist',
		url: G + 'waitlist/#4-find-and-email-your-waitlist',
		page: 'Waitlist guide, step 4',
		steps: [
			'In Shopify admin, open **Customers** and search for **tag:luminos-waitlist**.',
			'Click **Segments** and create a segment with your waitlist tag.',
			'Send that segment an email with **Shopify Email** or your email app.',
		],
		asks: ['find waitlist signups', 'waitlist customers', 'email the waitlist', 'export waitlist'],
	},
	{
		id: 'low-stock',
		title: 'Show “Only a few left” on a product',
		url: G + 'product-page-extras/#4-add-the-product-inventory-block',
		page: 'Product page extras guide, step 4',
		steps: [
			'Turn on inventory tracking for the product in Shopify admin.',
			'On a product page in the theme editor, add the **Product inventory** block under **Details**.',
			'Set the **Low stock threshold**.',
			'Turn on **Only show when stock is low** if you like, then save.',
		],
		asks: ['low stock message', 'only few left in stock', 'stock counter', 'inventory bar', 'show stock quantity', 'show remaining stock', 'how many items left', 'less than 5 in stock'],
	},
	{
		id: 'sticky-atc',
		title: 'Turn on the sticky add to cart bar',
		url: G + 'product-page-extras/#5-turn-on-the-sticky-add-to-cart-bar',
		page: 'Product page extras guide, step 5',
		steps: [
			'On a product page in the theme editor, click the **Product information** section.',
			'Turn on **Sticky add to cart bar**.',
			'Click the **Sticky add to cart** block to choose its style, then save.',
		],
		asks: ['sticky add to cart', 'fixed buy button', 'buy button always visible', 'add to cart bar on scroll', 'floating add to cart'],
	},
	{
		id: 'cost-per-use',
		title: 'Show the cost per use',
		url: G + 'product-page-extras/#1-add-the-uses-metafield',
		page: 'Product page extras guide, step 1',
		steps: [
			'Create a product metafield with the type **Integer** and the key `custom.uses`.',
			'Open each product and type how many uses one item lasts.',
			'Add the **Cost per use** block to your product page, then save.',
		],
		asks: ['cost per use', 'price per day', 'price per wear', 'cost per day'],
	},

	// Subscriptions
	{
		id: 'subscriptions',
		title: 'Offer subscribe and save',
		url: G + 'subscriptions/#1-install-a-subscription-app',
		page: 'Subscriptions guide, step 1',
		steps: [
			'Install **Shopify Subscriptions**, or another subscription app.',
			'Create a plan in the app and add your products.',
			'Add the **Purchase options** block above **Buy buttons** on your product template, then save.',
		],
		asks: ['subscriptions', 'subscribe and save', 'recurring orders', 'selling plan', 'subscription product', 'monthly delivery', 'sell every month'],
	},
	{
		id: 'subscriptions-fix',
		title: 'Fix subscription options that don’t show',
		url: G + 'subscriptions/#troubleshooting',
		page: 'Subscriptions guide, troubleshooting',
		steps: [
			'Check the product is listed in your subscription plan.',
			'Check the **Purchase options** block is on the template your live product uses.',
			'If the frequency menu is missing, add a second delivery frequency to the plan.',
		],
		asks: ['subscription not showing', 'purchase options missing', 'subscribe option not working'],
	},

	// Reviews
	{
		id: 'reviews-meta',
		title: 'Add product reviews without an app',
		url: G + 'meta-reviews/#2-create-the-lumin_review-definition',
		page: 'Meta Reviews guide, step 2',
		steps: [
			'Create a metaobject with the type `lumin_review` and the fields in the guide.',
			'Turn on **Storefronts API access** for it.',
			'Add your reviews and link each one to a product.',
			'Add the **Lumin Reviews** section to your product template.',
		],
		asks: ['product reviews', 'add reviews', 'customer reviews', 'meta reviews', 'reviews without app', 'write a review', 'star rating'],
	},
	{
		id: 'reviews-fix',
		title: 'Fix an empty reviews section',
		url: '/troubleshooting/common-issues/#meta-reviews-section-is-empty',
		page: 'Common issues',
		steps: [
			'Check the metaobject’s type is exactly `lumin_review`.',
			'Check **Storefronts API access** is on.',
			'Check each review is linked to the product you’re looking at.',
		],
		asks: ['reviews not showing', 'reviews section empty', 'meta reviews not working', 'reviews missing'],
	},
	{
		id: 'reviews-import',
		title: 'Import many reviews at once',
		url: G + 'meta-reviews/#5-bulk-import-with-matrixify-optional',
		page: 'Meta Reviews guide, step 5',
		steps: [
			'Download the sample file, `lumin-review-metaobjects.csv`, from the guide and replace its reviews with your own.',
			'Write each rating in the JSON format shown in the guide, not as a plain number.',
			'Import the file with the **Matrixify** app.',
		],
		asks: ['import reviews', 'bulk reviews csv', 'upload reviews', 'matrixify'],
	},

	// Promo popup, quick add, header and footer
	{
		id: 'promo-popup',
		title: 'Show a promo popup or bottom bar',
		url: G + 'promo-popup/#1-add-the-promo-popup',
		page: 'Promo popup and exit offer guide',
		steps: [
			'In the theme editor, open **Overlay group**, click **Add section** and choose **Promo popup**.',
			'Set **Mode** to **Testing** and choose a **Style**.',
			'Add your text, **Discount code** and **Link**.',
			'Set **Mode** to **Enabled** and save.',
		],
		asks: ['promo popup', 'sale popup', 'popup without email', 'corner popup', 'bottom bar popup'],
	},
	{
		id: 'promo-popup-dates',
		title: 'Schedule a promo popup',
		url: G + 'promo-popup/#dates',
		page: 'Promo popup and exit offer guide',
		steps: [
			'Select **Promo popup** in the theme editor.',
			'Fill in **Start date** and **End date**, for example **2027-01-15 09:00**.',
			'Set the same dates on the discount in Shopify.',
		],
		asks: ['schedule popup', 'popup start and end date', 'black friday popup'],
	},
	{
		id: 'exit-offer',
		title: 'Show an offer when shoppers leave',
		url: G + 'promo-popup/#4-set-up-the-exit-offer',
		page: 'Promo popup and exit offer guide',
		steps: [
			'Open **Overlay group → Email popup** and find **Exit popup**.',
			'Choose a **Type**, such as **Cart** or **Offer**.',
			'For an offer, create the discount in Shopify and type the same **Discount code**.',
		],
		asks: ['exit popup', 'exit intent popup', 'exit offer', 'popup when leaving', 'abandoned cart popup'],
	},
	{
		id: 'quick-add',
		title: 'Add a quick add button to product cards',
		url: G + 'quick-add/#1-turn-on-quick-add',
		page: 'Quick add popup guide',
		steps: [
			'Open **Theme settings → Product cards**.',
			'Turn on **Quick add**, and **Mobile quick add** for phones.',
			'Save, then test one product with options and one without.',
		],
		asks: ['quick add', 'quick buy button', 'quick shop button on collection page', 'quick add on mobile', 'plus button on product card'],
	},
	{
		id: 'quick-add-style',
		title: 'Change how the quick add popup looks',
		url: G + 'quick-add/#2-choose-a-popup-style',
		page: 'Quick add popup guide',
		steps: [
			'Open **Theme settings → Product cards** and find **Quick add popup**.',
			'Set **Style** to **Split**, **Compact** or **Drawer**, or **Product page** for no popup.',
			'Test a product with many options.',
		],
		asks: ['quick add popup', 'quick add popup style', 'quick view popup layout', 'turn off quick add popup'],
	},
	{
		id: 'quick-add-after',
		title: 'Open the cart after quick add',
		url: G + 'quick-add/#3-choose-what-happens-after-adding',
		page: 'Quick add popup guide',
		steps: [
			'Open **Theme settings → Product cards** and find **Quick add popup**.',
			'Set **After adding** to **Cart**.',
			'To open the drawer instead of the cart page, set **Type** to **Drawer** in **Theme settings → Cart**.',
		],
		asks: ['cart drawer doesn’t open after quick add', 'go to cart after quick add', 'pairs well with popup'],
	},
	{
		id: 'header-layout',
		title: 'Change the header layout',
		url: G + 'header-footer/#2-pick-a-header-layout',
		page: 'Header and footer guide',
		steps: [
			'In the theme editor, select the **Header** section.',
			'Choose a **Layout**. **Custom** lets you place each part yourself.',
			'Check it on a computer and a phone, then save.',
		],
		asks: ['header layout', 'move menu in header', 'logo position in header', 'center logo', 'departments menu'],
	},
	{
		id: 'header-transparent',
		title: 'Make the header transparent or sticky',
		url: G + 'header-footer/#4-make-the-header-sticky-or-transparent',
		page: 'Header and footer guide',
		steps: [
			'Select the **Header** section.',
			'Under a page type, such as **Home page**, turn on **Transparent background**.',
			'Choose a readable **Transparent header text** colour.',
			'For sticky, set **Sticky header** to **Always** or **On scroll up**.',
		],
		asks: ['transparent header', 'sticky header', 'header over image', 'fixed header', 'white logo on image'],
	},
	{
		id: 'footer',
		title: 'Set up the footer',
		url: G + 'header-footer/#6-fill-the-footer',
		page: 'Header and footer guide',
		steps: [
			'In the theme editor, select the **Footer** section and choose a **Style**.',
			'Add blocks such as **Link column**, **Newsletter** and **Payment icons**.',
			'Add your profile links in **Theme settings → Social media**.',
			'Fill in your policies in Shopify, then save.',
		],
		asks: ['footer', 'footer menu', 'edit footer', 'footer links', 'social icons in footer', 'payment icons in footer', 'copyright text'],
	},

	// Email popup
	{
		id: 'popup-setup',
		title: 'Set up the email popup',
		url: G + 'email-popup/#1-choose-when-it-opens',
		page: 'Email popup guide, step 1',
		steps: [
			'In the theme editor, open **Overlay group → Email popup**.',
			'Set the delay and how many days until it shows again.',
			'Set **Mode** to **Enabled** when you’re ready, then save.',
		],
		asks: ['email popup', 'newsletter popup', 'signup popup', 'pop up on home page', 'collect emails'],
	},
	{
		id: 'popup-discount',
		title: 'Show a discount code in the email popup',
		url: G + 'email-popup/#3-show-a-discount-code',
		page: 'Email popup guide, step 3',
		steps: [
			'Create the code in **Discounts** in Shopify admin.',
			'In the popup, select **Success message** and turn on **Show discount code**.',
			'Type the same code in **Discount code**, then save.',
		],
		asks: ['discount code popup', 'welcome discount', 'coupon after email signup', 'popup coupon', 'discount for signing up to newsletter'],
	},
	{
		id: 'popup-fix',
		title: 'Fix an email popup that opens too often or never',
		url: G + 'email-popup/#troubleshooting',
		page: 'Email popup guide, troubleshooting',
		steps: [
			'If it opens on every page, change **Mode** from **Testing** to **Enabled**.',
			'If it never opens, try a private window, because it stays hidden after you close it.',
			'Check **Show on homepage only** and that you’re not logged in as a customer.',
		],
		asks: ['popup not showing', 'popup opens every time', 'popup keeps opening', 'popup never opens'],
	},

	// Product page
	{
		id: 'tabs',
		title: 'Split the product description into tabs',
		url: G + 'product-tabs/#2-add-the-product-tabs-block',
		page: 'Product tabs guide, step 2',
		steps: [
			'In the product’s description, turn each tab title into a **Heading 3**.',
			'On the product page in the theme editor, add the **Product tabs** block under **Details**.',
			'Set **Product description** to **Split into tabs by heading**, then save.',
		],
		asks: ['product tabs', 'description tabs', 'shipping and returns tab', 'tabs on product page'],
	},
	{
		id: 'accordion',
		title: 'Add an accordion to the product page',
		url: G + 'product-tabs/#4-build-an-accordion',
		page: 'Product tabs guide, step 4',
		steps: [
			'In **Product information**, click **Add block** and choose **Accordion**.',
			'Open each **Accordion row** and give it a **Heading**.',
			'Add a **Text** block inside the row, then save.',
		],
		asks: ['accordion', 'collapsible rows', 'collapsible text', 'expandable sections on product page'],
	},
	{
		id: 'personalise-text',
		title: 'Add a text field for engraving or gift messages',
		url: G + 'personalisation/#1-add-a-text-field',
		page: 'Personalisation guide, step 1',
		steps: [
			'On a product page in the theme editor, add the **Special instructions** block under **Details**.',
			'Drag it above **Buy buttons** and set the **Heading**.',
			'Give it its own **Property name**, then save.',
		],
		note: 'What the customer types shows in the cart and on the order.',
		asks: ['engraving', 'gift message', 'custom text field on product', 'personalised product', 'customer note on product', 'customer name on product'],
	},
	{
		id: 'personalise-upload',
		title: 'Let customers upload a photo',
		url: G + 'personalisation/#2-add-a-photo-upload',
		page: 'Personalisation guide, step 2',
		steps: [
			'Add a **Special instructions** block to your product page.',
			'Set **Input type** to **File upload**.',
			'Choose the **Allowed files** and give it its own **Property name**, then save.',
		],
		note: 'You’ll find a link to the file on the order.',
		asks: ['photo upload', 'file upload on product', 'customer upload image'],
	},
	{
		id: 'siblings',
		title: 'Link products that are separate colours',
		url: G + 'sibling-products/#1-create-the-metafields',
		page: 'Sibling products guide',
		steps: [
			'Create a product metafield with the key **custom.siblings** and the type list of products.',
			'On every product in the group, select all the products, including itself.',
			'Add the **Sibling products** block above the variant picker.',
		],
		asks: ['sibling products', 'link separate products as colours', 'connect colour products', 'link colours together', 'products as variants'],
	},
	{
		id: 'siblings-missing',
		title: 'Fix sibling products that don’t show',
		url: G + 'sibling-products/#troubleshooting',
		page: 'Sibling products guide',
		steps: [
			'Fill in **Siblings** on this product too. The links aren’t two-way.',
			'Check that the key matches **Siblings metafield** in the block.',
			'In the editor, preview a product that has siblings.',
		],
		asks: ['sibling products not showing', 'siblings only show on one product', 'sibling block empty'],
	},
	{
		id: 'siblings-label',
		title: 'Shorten the names of sibling products',
		url: G + 'sibling-products/#1-create-the-metafields',
		page: 'Sibling products guide',
		steps: [
			'Create a product metafield with the key **custom.sibling_label** and the type single line text.',
			'Type a short name on each product, such as “Sage green”.',
		],
		asks: ['sibling shows full product title', 'change sibling name', 'short sibling label'],
	},
	{
		id: 'quick-order',
		title: 'Add a quick order list for wholesale',
		url: G + 'quick-order-list/#1-add-the-quick-order-list-to-a-product-template',
		page: 'Quick order list guide, step 1',
		steps: [
			'Open a product template in the theme editor.',
			'Click **Add section** and choose **Quick order list**.',
			'Choose whether to show images and SKUs, then save.',
		],
		note: 'To show it on some products only, put it on its own product template.',
		asks: ['quick order list', 'wholesale order form', 'order many variants', 'bulk order', 'b2b'],
	},

	// Pages and sections
	{
		id: 'track-order',
		title: 'Create a track order page',
		url: G + 'forms-track-order/#4-set-up-a-track-order-page',
		page: 'Forms and order tracking guide, step 4',
		steps: [
			'In **Online Store → Pages**, create a page and choose the **track-order** template.',
			'In the theme editor, select **Track order** and choose a **Tracking provider**.',
			'Add the page to your footer or help menu.',
		],
		asks: ['track order page', 'order tracking', 'parcel tracking', 'where is my order'],
	},
	{
		id: 'custom-form',
		title: 'Build a custom form',
		url: G + 'forms-track-order/#1-add-a-form',
		page: 'Forms and order tracking guide, step 1',
		steps: [
			'Open the page in the theme editor, click **Add section** and choose **Form builder**.',
			'Edit the **Field** blocks, and add more with **Add block → Field**.',
			'Keep one required field with the type **Email**, then save.',
		],
		note: 'Shopify emails each submission to your store’s contact email.',
		asks: ['contact form', 'custom form', 'form builder', 'wholesale application form', 'support form'],
	},
	{
		id: 'form-fix',
		title: 'Fix form messages that don’t arrive',
		url: G + 'forms-track-order/#troubleshooting',
		page: 'Forms and order tracking guide, troubleshooting',
		steps: [
			'Check the contact email in **Settings → Store details**.',
			'Check the form has a required **Email** field.',
			'Look in your spam folder.',
		],
		asks: ['contact form not working', 'form submissions not received', 'form email missing'],
	},
	{
		id: 'quiz',
		title: 'Create a product quiz',
		url: G + 'product-quiz/#1-create-the-quiz-page',
		page: 'Product quiz guide, step 1',
		steps: [
			'In **Online Store → Pages**, create a page and choose the **quiz** template.',
			'In the theme editor, write your **Question** and **Answer** blocks.',
			'Link each answer to products, a collection or tags, then save.',
		],
		asks: ['product quiz', 'product finder', 'recommendation quiz', 'find your routine'],
	},
	{
		id: 'faq-section',
		title: 'Add an FAQ to a page',
		url: G + 'lumin-faq/#1-add-the-lumin-faq-section',
		page: 'FAQ section guide, step 1',
		steps: [
			'Open the page in the theme editor, click **Add section** and choose **Lumin FAQ**.',
			'Edit each **Question** block, and add more with **Add Question**.',
			'Replace the sample email in the **Description**, then save.',
		],
		asks: ['faq', 'faq section', 'frequently asked questions', 'questions and answers'],
	},
	{
		id: 'comparison-table',
		title: 'Add a comparison table',
		url: G + 'comparison-table/#1-add-the-comparison-table-section',
		page: 'Comparison table guide, step 1',
		steps: [
			'In the theme editor, click **Add section** and choose **Comparison table**.',
			'Type a **Title** for each column.',
			'Fill in the **Row** blocks. Type **yes** for a tick and **no** for a cross.',
		],
		asks: ['comparison table', 'compare products', 'us vs them table', 'competitor comparison'],
	},
	{
		id: 'before-after',
		title: 'Add a before and after slider',
		url: G + 'comparison-wishlist/#3-add-a-comparison-slider',
		page: 'Comparison slider guide, step 3',
		steps: [
			'In the theme editor, add a **Custom section**.',
			'Click **Add block** and choose **Comparison slider**.',
			'Pick **Image 1** (before) and **Image 2** (after), then save.',
		],
		asks: ['before and after slider', 'image comparison slider', 'before after photos'],
	},
	{
		id: 'wishlist',
		title: 'Turn on the wishlist',
		url: G + 'comparison-wishlist/#1-turn-on-the-wishlist',
		page: 'Wishlist guide, step 1',
		steps: [
			'In the theme editor, open **Theme settings → Wishlist** and turn on **Enable wishlist**.',
			'For product pages, add the **Wishlist button** block after **Buy buttons**.',
			'Save.',
		],
		note: 'The list is saved in the shopper’s browser, so it stays on that device.',
		asks: ['wishlist', 'favourites heart', 'save products for later', 'wishlist heart not showing'],
	},
	{
		id: 'shop-the-look',
		title: 'Put product dots on a photo',
		url: G + 'shop-the-look/#1-add-the-shop-the-look-section',
		page: 'Shop the look guide, step 1',
		steps: [
			'In the theme editor, click **Add section**, choose **Shop the look** and pick an **Image**.',
			'Add a **Hotspot** for each product and move the sliders until the dot sits on it.',
			'Set the **Mobile position** too, because phones always use it.',
		],
		asks: ['shop the look', 'product hotspots', 'dots on image', 'shoppable image', 'tag products in photo'],
	},
	{
		id: 'video-stories',
		title: 'Add shoppable videos',
		url: G + 'video-stories/#1-add-the-video-stories-section',
		page: 'Video stories guide, step 1',
		steps: [
			'In the theme editor, click **Add section** and choose **Video stories**.',
			'Add a **Video** block for each clip and choose your file, or paste a YouTube or Vimeo link.',
			'Under **Shop the video**, pick the products, then save.',
		],
		asks: ['video stories', 'shoppable video', 'reels on store', 'tiktok videos', 'video with products'],
	},
	{
		id: 'prelander',
		title: 'Create a landing page for ads',
		url: G + 'prelander-pages/#1-create-the-page',
		page: 'Prelander pages guide, step 1',
		steps: [
			'In **Online Store → Pages**, add a page and choose a **prelander** template.',
			'Write the page in the theme editor.',
			'Point every button to your product, then save.',
		],
		asks: ['prelander', 'landing page for ads', 'advertorial page', 'listicle page', 'page without header and footer', 'page without menu'],
	},
	{
		id: 'mega-menu',
		title: 'Set up a mega menu',
		url: G + 'mega-menu/#1-build-the-menu-in-shopify',
		page: 'Mega menu guide',
		steps: [
			'In Shopify admin, open **Content → Menus** and put links inside your main menu items.',
			'In the theme editor, open **Header** and select the **Menu** block.',
			'Choose a **Media type**, or add **Tabbed products menu**, **Menu image** or **Menu product** blocks.',
			'Check it on desktop and mobile.',
		],
		asks: ['mega menu', 'header menu', 'navigation menu', 'dropdown menu', 'images in menu', 'products in menu', 'menu with tabs'],
	},
	{
		id: 'mega-menu-fix',
		title: 'Fix menu content that’s missing or in the wrong place',
		url: G + 'mega-menu/#troubleshooting',
		page: 'Mega menu guide',
		steps: [
			'Check **Link position in main menu** in the block. It’s a number, so it changes meaning when you reorder the menu.',
			'Check that the block has an **Image** or **Product**.',
			'Check **Show on**.',
		],
		asks: ['mega menu not showing', 'menu image missing', 'wrong menu opens', 'menu changed after reordering'],
	},
	{
		id: 'menu-badge',
		title: 'Add a New or Sale badge to a menu item',
		url: G + 'mega-menu/#4-add-a-badge-to-a-menu-item',
		page: 'Mega menu guide',
		steps: [
			'In the header’s **Menu** block, add a **Highlight link** block.',
			'Set **Link position in main menu**.',
			'Type the text in **Badge**, then save.',
		],
		asks: ['sale badge in menu', 'new label in navigation', 'highlight a menu link'],
	},
	{
		id: 'ingredients',
		title: 'Show your ingredients',
		url: G + 'ingredient-explorer/#1-add-the-section',
		page: 'Ingredient explorer guide, step 1',
		steps: [
			'In the theme editor, click **Add section** and choose **Ingredient explorer**.',
			'Replace the sample ingredients with your own.',
			'Pick a **Layout**: dots on a photo, cards or the full list. Then save.',
		],
		asks: ['ingredients', 'ingredient list', 'ingredient explorer', 'product ingredients section'],
	},
	{
		id: 'how-to-use',
		title: 'Show how to use a product, step by step',
		url: G + 'how-to-use/#1-add-the-section',
		page: 'How to use guide, step 1',
		steps: [
			'Open the product template in the theme editor, click **Add section** and choose **How-to-use ritual**.',
			'Edit the **Step** blocks. Each step needs a **Title** to show.',
			'Pick a **Layout**, then save.',
		],
		asks: ['how to use section', 'usage steps', 'routine steps', 'ritual section', 'morning and evening routine', 'product instructions'],
	},

	// Theme settings and setup
	{
		id: 'fonts-custom',
		title: 'Use your own font',
		url: G + 'theme-styling/#3-use-your-own-font-file',
		page: 'Colours, fonts and animations guide, step 3',
		steps: [
			'Upload the font in **Content → Files** and copy its link.',
			'In **Theme settings → Typography → Custom fonts**, turn on the role you want.',
			'Fill in the **Font family name** and paste the link into **Font file URL**, then save.',
		],
		asks: ['custom font', 'upload font', 'own font file', 'brand font', 'woff2'],
	},
	{
		id: 'fonts-change',
		title: 'Change the fonts and text sizes',
		url: G + 'theme-styling/#2-choose-your-fonts',
		page: 'Colours, fonts and animations guide, step 2',
		steps: [
			'In the theme editor, open **Theme settings → Typography**.',
			'Click a font to pick another one for body text or headings.',
			'Set the sizes under **Text preset**, then save.',
		],
		asks: ['change font', 'fonts', 'text size', 'bigger text', 'smaller text', 'heading size', 'typography'],
	},
	{
		id: 'colours',
		title: 'Change your store’s colours',
		url: G + 'theme-styling/#1-build-your-colour-palette',
		page: 'Colours, fonts and animations guide, step 1',
		steps: [
			'In the theme editor, open **Theme settings → Colors**.',
			'Set your brand colours in the palette at the top.',
			'Link buttons, prices and other settings to those palette colours, then save.',
		],
		asks: ['change colours', 'brand colours', 'button colour', 'colour palette', 'background colour', 'theme colors'],
	},
	{
		id: 'logo',
		title: 'Change your logo and favicon',
		url: '/getting-started/theme-settings/#brand-and-layout',
		page: 'Theme settings',
		steps: [
			'In the theme editor, open **Theme settings** (the gear icon).',
			'Open **Logo and favicon** and choose your images.',
			'Save.',
		],
		asks: ['logo', 'favicon', 'upload logo', 'change logo in header'],
	},
	{
		id: 'animations',
		title: 'Turn animations on or off',
		url: G + 'theme-styling/#6-animations',
		page: 'Colours, fonts and animations guide, step 6',
		steps: [
			'In the theme editor, open **Theme settings → Animations**.',
			'Choose the page transitions and the card hover effect you want.',
			'Save, then check your live store. Page transitions don’t play in the editor.',
		],
		asks: ['animations', 'page transitions', 'hover effect', 'disable animation', 'image zoom on hover'],
	},
	{
		id: 'install',
		title: 'Install LuminOS',
		url: '/getting-started/install/#upload-the-theme-zip',
		page: 'Install',
		steps: [
			'In Shopify admin, open **Online Store → Themes**.',
			'Click **Add theme → Upload zip file** and choose the LuminOS zip.',
			'Click **Customize** to set it up, then **Publish** when you’re ready.',
		],
		asks: ['install theme', 'upload theme zip', 'add theme to shopify', 'publish theme', 'get started'],
	},
	{
		id: 'activate',
		title: 'Activate your theme',
		url: '/getting-started/activation/#activate-in-the-theme-editor',
		page: 'Activate your theme',
		steps: [
			'Open LuminOS in the theme editor. The activation popup appears.',
			'Paste the activation key from your order email.',
			'Click **Activate theme**.',
		],
		asks: ['activate theme', 'activation key', 'where is my activation key', 'licence key', 'license key', 'activation code', 'where is my licence key', 'theme locked asks for key'],
	},
	{
		id: 'activate-fix',
		title: 'Fix an activation key that doesn’t work',
		url: '/getting-started/activation/#key-not-working',
		page: 'Activate your theme',
		steps: [
			'Check for typos. The key looks like **XXXX-XXXX-XXXX-XXXX-XXXX-XXXX**.',
			'Check you’re on the store the key was issued for.',
			'Still stuck? Email support@lumintheme.com.',
		],
		asks: ['activation key not working', 'licence key not working', 'license key invalid', 'activation not working', 'lost licence key'],
	},
];

/** Shown before anything is typed. The text goes into the search field when clicked. */
export const commonQuestions = [
	{ ask: 'How do I add a size chart?', id: 'size-chart-add' },
	{ ask: 'How do I set delivery days per country?', id: 'delivery-per-country' },
	{ ask: 'How do I add filters to my collections?', id: 'filters-add' },
	{ ask: 'How do I set up mix and match bundles?', id: 'bundles-setup' },
];

/** Shown when nothing matches. */
export const popularGuides = [
	{ label: 'Bundles', url: G + 'mix-and-match-bundles/' },
	{ label: 'Meta Reviews', url: G + 'meta-reviews/' },
	{ label: 'Quantity breaks', url: G + 'quantity-breaks/' },
	{ label: 'Cart drawer', url: G + 'cart-drawer/' },
];
