import { puzzles } from '#lib/server/puzzles.js';
import { titles } from '#lib/server/titles.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({ puzzles, titles });
