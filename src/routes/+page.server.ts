import { movies } from '#lib/server/movies.js';
import type { PageServerLoad } from './$types';

/** Only the few films the landing page shows; the rest of the pool stays out of the page. */
function pick(id: string) {
	const { title, year, descriptions } = movies.find((m) => m.id === id) ?? movies[0];
	return { title, year, descriptions };
}

export const load: PageServerLoad = () => ({
	sample: pick('home-alone'),
	example: pick('jaws'),
	// The demo only types the first description; do not ship the others.
	demo: ['the-lion-king', 'jaws', 'the-matrix'].map((id) => {
		const { title, year, descriptions } = pick(id);
		return { title, year, line: descriptions[0] };
	})
});
