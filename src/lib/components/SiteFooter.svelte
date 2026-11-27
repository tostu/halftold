<script lang="ts">
	import { movies } from '#lib/data/movies.js';
	import Logo from './Logo.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="mt-16 border-t-2 border-ink bg-card">
	<div class="bulb-strip -mt-[7px]" aria-hidden="true"></div>
	<div class="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-[1.4fr_1fr_1fr] sm:px-6">
		<div>
			<p class="text-3xl"><Logo /></p>
			<p class="mt-3 max-w-xs text-sm leading-relaxed opacity-75">
				A guessing game for people who have seen too many movies and explain them badly anyway.
			</p>
		</div>

		<div>
			<h2 class="mb-3 text-xs font-bold tracking-widest uppercase opacity-60">The program</h2>
			<ul class="space-y-1.5 text-sm">
				<li>{movies.length} movies, three bad descriptions each</li>
				<li>100 · 60 · 30 points per round</li>
				<li>Spoiler-free results to share</li>
			</ul>
		</div>

		<nav aria-label="Footer">
			<h2 class="mb-3 text-xs font-bold tracking-widest uppercase opacity-60">Lobby</h2>
			<ul class="space-y-1.5 text-sm">
				<li><a class="underline-offset-4 hover:underline" href="#play">Play now</a></li>
				<li><a class="underline-offset-4 hover:underline" href="#how">How it plays</a></li>
				<li><a class="underline-offset-4 hover:underline" href="#coming-soon">Coming soon</a></li>
			</ul>
		</nav>
	</div>
	<div class="border-t-2 border-dashed border-ink/30">
		<p
			class="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-4 text-xs tracking-widest uppercase opacity-60 sm:px-6"
		>
			<span>© {year} Halftold</span>
			<span>No movies were spoiled in the making of this game</span>
		</p>
	</div>
</footer>
