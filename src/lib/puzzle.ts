/**
 * Obfuscation, not security. Without a server the client has to be able to
 * check answers, so a determined player can always recover them (for example
 * by hashing every suggestable title). This only keeps answers out of plain
 * sight: no titles next to descriptions in the bundle, no readable
 * descriptions to grep for, nothing obvious in DevTools.
 */

/** One playable round: answer hash plus encoded descriptions. */
export type Puzzle = { h: string; d: string };

const SALT = 'halftold/popcorn';

/** cyrb53: small, fast 53-bit string hash. Not cryptographic, does not need to be. */
function cyrb53(str: string): number {
	let h1 = 0xdeadbeef;
	let h2 = 0x41c6ce57;
	for (let i = 0; i < str.length; i++) {
		const ch = str.charCodeAt(i);
		h1 = Math.imul(h1 ^ ch, 2654435761);
		h2 = Math.imul(h2 ^ ch, 1597334677);
	}
	h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
	h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
	h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
	h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
	return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

/** Hash of a title id, compared against a puzzle's `h`. */
export function hashId(id: string): string {
	return cyrb53(SALT + id).toString(36);
}

/** XOR with a per-puzzle key; applying it twice restores the input. */
function xor(bytes: Uint8Array, key: string): Uint8Array {
	const k = new TextEncoder().encode(SALT + key);
	return bytes.map((b, i) => b ^ k[i % k.length]);
}

function toBase64(bytes: Uint8Array): string {
	let bin = '';
	for (const b of bytes) bin += String.fromCharCode(b);
	return btoa(bin);
}

function fromBase64(text: string): Uint8Array {
	return Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
}

export function encodePuzzle(id: string, descriptions: readonly string[]): Puzzle {
	const h = hashId(id);
	const bytes = new TextEncoder().encode(JSON.stringify(descriptions));
	return { h, d: toBase64(xor(bytes, h)) };
}

export function decodeHints(puzzle: Puzzle): string[] {
	const bytes = xor(fromBase64(puzzle.d), puzzle.h);
	return JSON.parse(new TextDecoder().decode(bytes)) as string[];
}
