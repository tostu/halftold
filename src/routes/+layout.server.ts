import { movies } from '#lib/server/movies.js';
import type { LayoutServerLoad } from './$types';

// Movie data stays server-side; pages only get what they show.
export const load: LayoutServerLoad = () => ({ movieCount: movies.length });
