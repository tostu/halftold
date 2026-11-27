/**
 * Regenerates the README screenshots in docs/screenshots.
 * Needs a running dev server: `bun run dev`, then
 * `bun scripts/screenshots.ts [baseUrl]` (default http://localhost:5173).
 */
import { chromium, type Page } from 'playwright';
import { movies } from '../src/lib/data/movies.ts';

const base = process.argv[2] ?? 'http://localhost:5173';
const out = new URL('../docs/screenshots/', import.meta.url).pathname;

// Math.random is pinned to 0 in the page, so the game's shuffle is predictable.
// Replicate it here to know which movie comes first.
function firstMovie() {
	const queue = [...movies];
	for (let i = queue.length - 1; i > 0; i--) [queue[i], queue[0]] = [queue[0], queue[i]];
	return queue[queue.length - 1];
}
const answer = firstMovie();
const wrong = movies.find((m) => m.id !== answer.id)!;

async function guess(page: Page, title: string) {
	const input = page.getByRole('combobox');
	await input.fill(title);
	await page
		.getByRole('option', { name: new RegExp(`^${escape(title)}`) })
		.first()
		.waitFor();
	await input.press('Enter');
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const browser = await chromium.launch();

for (const scheme of ['light', 'dark'] as const) {
	const context = await browser.newContext({
		viewport: { width: 1280, height: 800 },
		deviceScaleFactor: 2,
		colorScheme: scheme,
		reducedMotion: 'reduce'
	});
	await context.addInitScript(() => {
		Math.random = () => 0;
	});
	const page = await context.newPage();

	await page.goto(base);
	await page.waitForTimeout(3500); // let the demo screen type its first line
	await page.screenshot({ path: `${out}landing-${scheme}.png` });

	await page.goto(`${base}/play`);
	await page.getByRole('combobox').waitFor();
	await guess(page, wrong.title);
	await page.getByText('Description 2').waitFor();
	await page.getByRole('combobox').blur();
	await page.locator('main').screenshot({ path: `${out}play-${scheme}.png` });

	await guess(page, answer.title);
	await page.getByTestId('result').waitFor();
	await page.waitForTimeout(600); // stamp animation
	await page.locator('main').screenshot({ path: `${out}result-${scheme}.png` });

	await context.close();
}

await browser.close();
console.log(`Saved screenshots to ${out}`);
