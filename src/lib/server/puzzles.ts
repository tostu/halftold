import { encodePuzzle, type Puzzle } from '#lib/puzzle.js';
import { titleId } from '#lib/titles.js';
import { movies } from './movies.js';

/** The playable pool as the client gets it: no titles, no readable descriptions. */
export const puzzles: Puzzle[] = movies.map((m) =>
	encodePuzzle(titleId(m.title, m.year), m.descriptions)
);
