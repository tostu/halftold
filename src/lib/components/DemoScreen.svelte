<script lang="ts">
	import { onMount } from 'svelte';
	import { movies } from '#lib/data/movies.js';

	/** Self-playing demo: types a bad description, then reveals the film. */
	const demo = ['the-lion-king', 'jaws', 'the-matrix']
		.map((id) => movies.find((m) => m.id === id))
		.filter((m) => m !== undefined);

	let index = $state(0);
	let typed = $state(0);
	let revealed = $state(false);

	const movie = $derived(demo[index]);
	const text = $derived(movie.descriptions[0]);

	onMount(() => {
		let cancelled = false;
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

		(async () => {
			let i = 0;
			while (!cancelled) {
				const full = demo[i].descriptions[0];
				index = i;
				revealed = false;
				if (reduced) {
					typed = full.length;
					await sleep(3500);
				} else {
					for (let n = 0; n <= full.length && !cancelled; n++) {
						typed = n;
						await sleep(42);
					}
					await sleep(1400);
				}
				if (cancelled) return;
				revealed = true;
				await sleep(2600);
				i = (i + 1) % demo.length;
			}
		})();

		return () => {
			cancelled = true;
		};
	});
</script>

<figure
	class="relative rounded-[36px] bg-ticket-ink p-3 text-ticket shadow-2xl shadow-ticket-ink/30 dark:bg-[#3a2c23]"
	aria-label="Example round"
>
	<div class="flex min-h-[300px] flex-col justify-between rounded-[26px] bg-[#2b211b] p-7 sm:p-9">
		<p class="flex items-center justify-between text-sm opacity-60">
			<span>Description 1</span>
			<span class="font-mono">100 pts</span>
		</p>

		<p class="font-mono text-2xl leading-snug sm:text-[1.7rem]" aria-live="off">
			<span class={revealed ? '' : 'caret'}>{text.slice(0, typed)}</span>
		</p>

		<p class="flex min-h-11 items-center gap-3">
			{#if revealed}
				<span
					class="rounded-full bg-gold px-4 py-2 font-display text-lg font-black text-ticket-ink"
				>
					{movie.title}
				</span>
				<span class="text-sm opacity-60">{movie.year}</span>
			{:else}
				<span class="rounded-full px-4 py-2 text-sm ring-1 ring-ticket/20"
					>Which movie is this?</span
				>
			{/if}
		</p>
	</div>
	<!-- projector feet: two rounded tabs, a little retro hardware -->
	<span
		class="absolute -bottom-3 left-16 h-4 w-10 rounded-b-xl bg-ticket-ink dark:bg-[#3a2c23]"
		aria-hidden="true"
	></span>
	<span
		class="absolute right-16 -bottom-3 h-4 w-10 rounded-b-xl bg-ticket-ink dark:bg-[#3a2c23]"
		aria-hidden="true"
	></span>
</figure>
