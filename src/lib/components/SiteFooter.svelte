<script lang="ts">
	import { resolve } from '$app/paths';
	import { movies } from '#lib/data/movies.js';
	import Logo from './Logo.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="mt-auto px-4 pt-20 pb-6 sm:px-6">
	<div
		class="mx-auto grid max-w-6xl gap-10 rounded-[28px] bg-ticket-ink px-6 py-10 text-ticket sm:grid-cols-[1.5fr_1fr_1fr] sm:px-10 dark:bg-card"
		style:--color-ink="#1d1612"
	>
		<div>
			<p class="text-3xl"><Logo /></p>
			<p class="mt-4 max-w-xs leading-relaxed opacity-75">
				A guessing game for people who have seen too many movies and explain them badly anyway.
			</p>
		</div>

		<div>
			<h2 class="mb-3 font-display text-lg font-bold">The house</h2>
			<ul class="space-y-2 opacity-80">
				<li>{movies.length} films, three bad descriptions each</li>
				<li>100 · 60 · 30 points per round</li>
				<li>Spoiler-free results to share</li>
			</ul>
		</div>

		<nav aria-label="Footer">
			<h2 class="mb-3 font-display text-lg font-bold">Lobby</h2>
			<ul class="space-y-2 opacity-80">
				<li><a class="hover:text-gold" href={resolve('/play')}>Play now</a></li>
				<li><a class="hover:text-gold" href="{resolve('/')}#how">How it plays</a></li>
				<li><a class="hover:text-gold" href="{resolve('/')}#programme">Programme</a></li>
			</ul>
		</nav>

		<p
			class="flex flex-wrap justify-between gap-2 border-t border-ticket/15 pt-6 text-sm opacity-60 sm:col-span-3"
		>
			<span>© {year} Halftold</span>
			<span class="font-mono">Nº {String(year).padStart(6, '0')} · No movies were spoiled</span>
		</p>
	</div>
</footer>
