import { answers, commonQuestions, popularGuides } from './answers.mjs';
import { ANSWER_SCORE, CLOSE_SCORE, RELATED_SCORE, createMatcher, searchWords, understand } from './match.mjs';

export interface Answer {
	id: string;
	title: string;
	url: string;
	page: string;
	steps: string[];
	note?: string;
}
export interface Row {
	title: string;
	detail: string;
	url: string;
}
interface PageResult {
	id: string;
	score: number;
	data: () => Promise<{
		url: string;
		meta: { title: string };
		sub_results: { title: string; url: string; weighted_locations: { balanced_score: number }[] }[];
	}>;
}

export type Finder = ReturnType<typeof createFinder>;

export function createFinder() {
	const match = createMatcher(answers);
	const bundle = import.meta.env.BASE_URL.replace(/\/$/, '') + '/pagefind/pagefind.js';
	// The page index only exists in a built site, so `astro dev` shows answers without pages.
	const pagefind: Promise<any> = import(/* @vite-ignore */ bundle).catch(() => null);

	return {
		common: commonQuestions.map((c) => ({ ask: c.ask, page: answers.find((a) => a.id === c.id)!.page })),
		popular: popularGuides,

		answers(query: string): { answer?: Answer; related: Row[] } {
			const results = match(query) as { answer: Answer; score: number }[];
			const answer = results[0]?.score >= ANSWER_SCORE ? results[0].answer : undefined;
			const related = results
				.slice(answer ? 1 : 0)
				.filter((r) => r.score >= (answer ? RELATED_SCORE : CLOSE_SCORE))
				.slice(0, 3)
				.map(({ answer: a }) => ({ title: a.title, detail: a.page, url: a.url }));
			return { answer, related };
		},

		async pages(query: string): Promise<Row[]> {
			const pf = await pagefind;
			const words = searchWords(query);
			if (!pf || !words.length) return [];
			let found: PageResult[] = (await pf.search(words.join(' '))).results;
			if (!found.length && words.length > 1) found = await mostWords(pf, words);
			const data = await Promise.all(found.slice(0, 8).map((r) => r.data()));
			const rows = data.map((page) => {
				const strength = (s: (typeof page.sub_results)[number]) => s.weighted_locations.reduce((n, l) => n + l.balanced_score, 0);
				const best = [...page.sub_results].sort((a, b) => strength(b) - strength(a))[0];
				const detail = best && best.title !== page.meta.title ? best.title : kind(page.url);
				return { title: page.meta.title, detail, url: best?.url ?? page.url };
			});
			// With several words, a page that only mentions them in passing isn't worth listing.
			if (words.length === 1) return rows;
			const topic = understand(query).words;
			return rows.filter((r) => understand(`${r.title} ${r.detail}`).words.some((w: string) => topic.includes(w)));
		},
	};
}

/** The small line for a page whose best match is the page itself. */
const kind = (url: string) =>
	url.includes('/guides/') ? 'Guide' : url.includes('/sections/') ? 'All settings' : url.includes('/getting-started/') ? 'Getting started' : 'Docs page';

/** Pagefind needs every word on the page. When none has them all, take pages with most of them. */
async function mostWords(pf: any, words: string[]): Promise<PageResult[]> {
	const lists: PageResult[][] = await Promise.all(words.map(async (w) => (await pf.search(w)).results));
	const biggest = 170;
	const weights = lists.map((l) => Math.log(1 + biggest / Math.max(1, l.length)));
	const total = weights.reduce((a, b) => a + b, 0);
	const pages = new Map<string, { result: PageResult; share: number }>();
	lists.forEach((list, i) => {
		for (const result of list) {
			const entry = pages.get(result.id) ?? { result, share: 0 };
			entry.share += weights[i] / total;
			pages.set(result.id, entry);
		}
	});
	return [...pages.values()]
		.filter((p) => p.share >= 0.75)
		.sort((a, b) => b.share - a.share || b.result.score - a.result.score)
		.map((p) => p.result);
}
