/**
 * Finds the written answer that best fits a question. Runs in the browser, no server needed.
 * Words are compared after filler is dropped and words with the same meaning are merged.
 */

/** Phrases first, because they decide what the single words mean. */
const PHRASES = [
	[/\b(un)?licen[cs]es?\b/g, 'licence'],
	[/\b(is|are|does|do|did|was|will|can)( not|nt)? (not )?(show|appear|display|work|load|open|apply|arrive|update)\w* (up )?(at all|anymore)\b/g, ' fixit '],
	[/\b(isnt|arent|doesnt|wont|cant|didnt|not|never|stopped|stops)( be)? (show|appear|display|work|load|open|apply|arriv|visible|receiv|updat|fill)\w*( up)?\b/g, ' fixit '],
	[/\b(is|are|gone|went) (missing|empty|broken|blank|wrong|stuck)\b/g, ' fixit '],
	[/\b(dont|do not|stop|not|without) (show|display|want|have)\w*\b/g, ' hide '],
	[/\b(turn|switch|take)(ing)? (it )?off\b/g, ' hide '],
	[/\bget rid of\b/g, ' hide '],
	[/\bpromo(tion)? bars?\b|\btop bars?\b/g, 'announcement bar'],
	[/\bsize ?(guides?|charts?)\b|\bsizing (charts?|guides?|tables?)\b|\bsize tables?\b|\bmeasurements? (charts?|tables?)\b/g, 'size chart'],
	[/\bpop ?ups?\b|\bmodals?\b/g, 'popup'],
	[/\bpre ?orders?(ing|ed)?\b/g, 'preorder'],
	[/\bback ?orders?\b/g, 'preorder'],
	[/\bcheck ?out\b/g, 'checkout'],
	[/\bup ?sells?(ing)?\b|\bcross ?sells?(ing)?\b/g, 'upsell'],
	[/\bfbt\b/g, 'frequently bought together'],
	[/\batc\b/g, 'add to cart'],
	[/\badd to (the )?(cart|bag|basket)\b/g, 'addtocart'],
	[/\b(buy|purchase) buttons?\b/g, 'addtocart'],
	[/\b(is |are |come |comes )?back in stock\b|\b(is|are|comes?) back\b|\bnotify me\b|\bwaiting list\b/g, 'waitlist'],
	[/\bsold ?out\b|\bout of stock\b/g, 'soldout'],
	[/\bfaqs?\b|\bfrequently asked( questions?)?\b/g, 'faq'],
	[/\bfile types?\b/g, 'file'],
	[/\be ?mails?\b/g, 'email'],
	[/\bbest ?sellers?\b/g, 'bestseller'],
	[/\bprice (plans?|tables?)\b/g, 'pricing tiers'],
	[/\bland(ing)? pages?\b/g, 'landingpage'],
	[/\bhow to use\b(?=$| (section|guide|block|steps?|routine))/g, 'howtouse'],
];

/** Words that mean the same thing here. The first word in each row is the one we keep. */
const SAME = `
fixit fix broken missing wrong problem issue error bug stuck invalid failed fail trouble
hide remove disable exclude delete without except
some selected certain specific particular few individual chosen
only just limit restrict exclusively
colour color colored coloured shade
delivery shipping ship shipment dispatch arrival arrive
discount coupon promo promotion voucher offer deal percent percentage
image photo picture pic img
countdown timer clock
sticky fixed floating
review testimonial
badge label sticker ribbon tag
menu navigation nav
announcement topbar
country region countries market nation
filter filtering facet
sort sorting order-by
swatch swatches dot circle
bundle bundles kit box
subscription subscribe recurring subscriptions
wishlist favourite favorite heart
personalise personalize personalisation personalization engrave engraving engraved monogram
customise customize customisation customization
quantity volume bulk multi multibuy
video reel clip tiktok
font typeface typography lettering
sidebar vertical
track tracking parcel
form forms
quiz finder
accordion collapsible expandable collapse
popup newsletter
install installation upload-theme
activate activation activating
inventory stock remaining
cart basket bag
different multiple various
date day days time
collection category
`;
const SAME_MAP = new Map();
for (const line of SAME.trim().split('\n')) {
	const [main, ...rest] = line.split(' ');
	for (const word of [main, ...rest]) SAME_MAP.set(stem(word), stem(main));
}

const FILLER = new Set(
	`a an and any are as at be by can could do does did for from get give has have help how i if in into is it its
	let like make me my need of on onto or our please put set should so that the their them then there these this those
	to up us use using want was way we what when where which who why will with would you your show showing shown display
	add adding create creating enable change edit setup settings setting configure page pages shop store website site
	theme luminos lumin shopify section block customer customers shopper shoppers visitor allow possible able here
	have new-line dont im ive id also all every each some-thing something one via per`.split(/\s+/),
);

/** Words that say little about the topic, so they count less. */
const SOFT = new Set(['mobile', 'phone', 'desktop', 'product', 'order', 'button', 'free', 'work', 'text', 'when', '2', '3', '10', 'country', 'some', 'only', 'different', 'own', 'custom', 'page']);

const COUNTRIES = {
	AU: 'australia', NZ: 'new zealand', IT: 'italy', FR: 'france', DE: 'germany', ES: 'spain', PT: 'portugal',
	NL: 'netherlands|holland', BE: 'belgium', AT: 'austria', CH: 'switzerland', IE: 'ireland',
	GB: 'united kingdom|uk|great britain|britain|england', US: 'united states|usa|america', CA: 'canada', MX: 'mexico',
	BR: 'brazil', AR: 'argentina', SE: 'sweden', NO: 'norway', DK: 'denmark', FI: 'finland', PL: 'poland',
	CZ: 'czech republic|czechia', GR: 'greece', RO: 'romania', HU: 'hungary', IN: 'india', JP: 'japan', CN: 'china',
	KR: 'south korea', SG: 'singapore', HK: 'hong kong', MY: 'malaysia', TH: 'thailand', ID: 'indonesia',
	PH: 'philippines', AE: 'united arab emirates|uae|dubai', SA: 'saudi arabia', IL: 'israel', TR: 'turkey',
	ZA: 'south africa', EG: 'egypt', LU: 'luxembourg', IS: 'iceland', HR: 'croatia', SI: 'slovenia', SK: 'slovakia',
	BG: 'bulgaria',
};
const COUNTRY_LABEL = {
	NL: 'the Netherlands', GB: 'the United Kingdom', US: 'the United States', CZ: 'Czechia',
	AE: 'the United Arab Emirates', PH: 'the Philippines',
};
const titleCase = (s) => s.replace(/\b\w/g, (c) => c.toUpperCase());

function stem(word) {
	let w = word;
	if (w.length > 4 && w.endsWith('ies')) w = w.slice(0, -3) + 'y';
	else if (w.length > 4 && /(ches|shes|sses|xes)$/.test(w)) w = w.slice(0, -2);
	else if (w.length > 3 && w.endsWith('s') && !/(ss|us|is)$/.test(w)) w = w.slice(0, -1);
	if (w.length > 6 && w.endsWith('ing')) w = w.slice(0, -3);
	else if (w.length > 5 && w.endsWith('ed')) w = w.slice(0, -2);
	return w;
}

const plain = (text) =>
	text
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/['’`]/g, '')
		.replace(/[^\p{L}\p{N}{}]+/gu, ' ')
		.trim();

/** Turns text into the words that matter, plus any countries it names. */
export function understand(text) {
	const raw = plain(text);
	const countries = [];
	// "US" is a country only in capitals or as "the us"; "us" on its own is a pronoun.
	let s = ` ${raw.replace(/\bUS\b/g, 'usa').toLowerCase().replace(/\bthe us\b/g, 'usa')} `;
	for (const [code, names] of Object.entries(COUNTRIES)) {
		const re = new RegExp(`\\b(${names})\\b`, 'g');
		if (re.test(s)) {
			countries.push({ code, name: COUNTRY_LABEL[code] || titleCase(names.split('|')[0]) });
			s = s.replace(re, ' country ');
		}
	}
	s = s.replace(/\b(europe|european union|eu|abroad|overseas|international(ly)?|worldwide)\b/g, ' country ');
	s = s.replace(/\{(country|code)\}/g, ' country ');
	for (const [re, to] of PHRASES) s = s.replace(re, to);
	const words = [];
	for (const w of s.split(/\s+/)) {
		if (!w || FILLER.has(w)) continue;
		const st = stem(w);
		const word = SAME_MAP.get(st) || st;
		if (!FILLER.has(word) && !words.includes(word)) words.push(word);
	}
	return { words, countries };
}

/** The question without filler, in the reader's own words. Used for the page search. */
export function searchWords(text) {
	return plain(text)
		.toLowerCase()
		.split(/\s+/)
		.filter((w) => w && !FILLER.has(w) && w !== 'only');
}

function closeEnough(a, b, max) {
	if (Math.abs(a.length - b.length) > max) return false;
	let prev2 = [];
	let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
	for (let i = 1; i <= a.length; i++) {
		const row = [i];
		for (let j = 1; j <= b.length; j++) {
			const cost = a[i - 1] === b[j - 1] ? 0 : 1;
			row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
			if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], prev2[j - 2] + 1);
		}
		prev2 = prev;
		prev = row;
	}
	return prev[b.length] <= max;
}

/** Below this, it isn't shown as the answer. */
export const ANSWER_SCORE = 0.57;
/** Below this, it isn't listed under "More in the docs" either. */
export const RELATED_SCORE = 0.4;
/** With no answer to lead with, suggestions have to fit a little better. */
export const CLOSE_SCORE = 0.53;

export function createMatcher(answers) {
	const docs = answers.map((answer) => {
		const asks = [answer.title, ...answer.asks].map((t) => understand(t).words).filter((w) => w.length);
		const steps = understand(answer.steps.join(' ')).words;
		// Answers that work both ways ("show or hide") list wordings with and without the word.
		const either = new Set(['fixit', 'hide'].filter((w) => asks.some((a) => !a.includes(w))));
		return { answer, asks, all: new Set(asks.flat()), steps: new Set(steps), either };
	});
	const count = new Map();
	for (const d of docs) for (const w of d.all) count.set(w, (count.get(w) || 0) + 1);
	const vocab = [...count.keys()];
	const weight = (w) => (SOFT.has(w) ? 0.4 : 1) * Math.log(1 + docs.length / (count.get(w) || 1));
	const sum = (words) => words.reduce((n, w) => n + weight(w), 0);

	/** Fixes small typos, and finishes the last word while someone is still typing. */
	function known(words, typing) {
		return words.map((w, i) => {
			if (count.has(w)) return w;
			if (typing && i === words.length - 1 && w.length >= 3) {
				const start = vocab.filter((v) => v.startsWith(w)).sort((a, b) => count.get(b) - count.get(a))[0];
				if (start) return start;
			}
			if (w.length < 5) return w;
			const near = vocab.filter((v) => v.length >= 4 && v[0] === w[0] && closeEnough(w, v, w.length >= 8 ? 2 : 1));
			return near.sort((a, b) => count.get(b) - count.get(a))[0] || w;
		});
	}

	return function match(question) {
		const { words: rawWords, countries } = understand(question);
		const words = [...new Set(known(rawWords, !/\s$/.test(question)))];
		if (!words.length) return [];
		const total = sum(words);
		const results = [];
		for (const d of docs) {
			let best = 0;
			for (const ask of d.asks) {
				const both = sum(ask.filter((w) => words.includes(w)));
				if (!both) continue;
				best = Math.max(best, 0.62 * (both / total) + 0.38 * (both / sum(ask)));
			}
			if (!best) continue;
			// A little credit for words found elsewhere in the same answer.
			const extra = sum(words.filter((w) => d.all.has(w) || d.steps.has(w))) / total;
			let score = 0.85 * best + 0.15 * extra;
			// "Fix" and "hide" change the meaning, so both sides should agree on them.
			for (const w of ['fixit', 'hide']) {
				if (words.includes(w) && !d.all.has(w)) score -= 0.25;
				if (!words.includes(w) && d.all.has(w) && !d.either.has(w)) score -= 0.08;
			}
			// An answer about one country only fits a question about countries.
			if (d.answer.title.includes('{country}') && !words.includes('country')) score -= 0.4;
			results.push({ answer: fill(d.answer, countries), score });
		}
		return results.sort((a, b) => b.score - a.score);
	};
}

/** Puts the named countries into answers that have room for them. */
function fill(answer, countries) {
	const hasSlot = answer.title.includes('{country}');
	if (!hasSlot) return answer;
	const names = countries.map((c) => c.name);
	const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0];
	const code = countries.map((c) => c.code).join(', ') || 'AU';
	return {
		...answer,
		title: list ? answer.title.replace('{country}', list) : answer.fallbackTitle,
		steps: answer.steps.map((s) => s.replace('{code}', code)),
	};
}
