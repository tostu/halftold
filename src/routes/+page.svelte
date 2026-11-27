<script lang="ts">
	import { onMount } from 'svelte';
	import { Game, MAX_GUESSES, POINTS } from '#lib/game.svelte.js';
	import { movies } from '#lib/data/movies.js';
	import Guess from '#lib/components/Guess.svelte';
	import Hints from '#lib/components/Hints.svelte';
	import Logo from '#lib/components/Logo.svelte';

	// Created client-side only: random pick + localStorage would mismatch SSR output.
	let game = $state<Game>();
	let shared = $state<'idle' | 'copied' | 'failed'>('idle');

	onMount(() => {
		game = new Game();
	});

	const titleOf = (id: string) => movies.find((m) => m.id === id)?.title ?? id;

	const steps = [
		{ points: POINTS[0], text: 'The dumbest one. Nail it here for full points.' },
		{ points: POINTS[1], text: 'Wrong? A second one names the setting.' },
		{ points: POINTS[2], text: 'Last chance. This one is nearly a giveaway.' }
	];

	const stats = $derived([
		{ label: 'Streak', value: game?.streak ?? 0, id: 'streak' },
		{ label: 'Best', value: game?.best ?? 0, id: 'best' },
		{ label: 'Score', value: game?.score ?? 0, id: 'score' }
	]);

	const comingSoon = [
		{ title: 'Daily round', text: 'Same movie for everyone, once a day. Compare tickets.' },
		{ title: 'Streamer mode', text: 'Your Twitch chat guesses along. Streamer vs. chat.' },
		{ title: 'Tell it badly', text: 'You explain a movie terribly, chat has to get it.' }
	];

	async function share() {
		if (!game) return;
		try {
			await navigator.clipboard.writeText(game.shareText(location.origin));
			shared = 'copied';
		} catch {
			shared = 'failed';
		}
	}

	function next() {
		shared = 'idle';
		game?.next();
	}
</script>

<header class="border-b-2 border-ink bg-card">
	<div
		class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-5 sm:px-6"
	>
		<div class="flex items-end gap-5">
			<h1 class="text-4xl sm:text-5xl">
				<Logo />
			</h1>
			<p
				class="hidden border-l-2 border-ink/30 pb-1 pl-5 text-xs font-bold tracking-widest uppercase opacity-70 md:block"
			>
				Movies,<br />badly told.
			</p>
		</div>

		<nav aria-label="Main" class="hidden items-center gap-6 text-sm font-bold lg:flex">
			<a class="underline-offset-4 hover:underline" href="#play">Play</a>
			<a class="underline-offset-4 hover:underline" href="#how">How it plays</a>
			<a class="underline-offset-4 hover:underline" href="#coming-soon">Coming soon</a>
		</nav>

		<dl class="flex gap-2 text-center" aria-label="Your stats">
			{#each stats as stat (stat.id)}
				<div class="min-w-16 border-2 border-ink bg-paper px-3 py-1">
					<dt class="text-[0.6rem] font-bold tracking-widest uppercase opacity-60">
						{stat.label}
					</dt>
					<dd class="font-display text-xl font-extrabold" data-testid={game ? stat.id : undefined}>
						{game ? stat.value : '–'}
					</dd>
				</div>
			{/each}
		</dl>
	</div>
	<div class="bulb-strip -mb-[7px]" aria-hidden="true"></div>
</header>

<main
	id="play"
	class="mx-auto grid w-full max-w-6xl scroll-mt-4 items-start gap-10 px-4 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_300px]"
>
	<div class="flex flex-col gap-4">
		<p class="flex items-center gap-3 text-xs font-bold tracking-widest uppercase">
			<span class="size-2 animate-pulse rounded-full bg-accent"></span>
			Now showing
			<span class="hidden opacity-50 sm:inline">· guess the movie from the worst possible summary</span>
		</p>
		{#if game}
			<article
				class="border-2 border-ink bg-card shadow-[6px_6px_0_0_var(--color-ink)]"
				aria-label="Round {game.round}"
			>
				<div
					class="flex items-center justify-between gap-4 border-b-2 border-ink px-5 py-2 text-xs font-bold tracking-widest uppercase"
				>
					<span>Admit one · Nº {String(game.round).padStart(3, '0')}</span>
					<span
						class="flex items-center gap-1.5"
						aria-label="{game.hintLevel} of {MAX_GUESSES} descriptions"
					>
						{#each { length: MAX_GUESSES }, i (i)}
							<span
								class="size-2.5 rounded-full border-2 border-ink {i < game.hintLevel
									? 'bg-ink'
									: ''}"
							></span>
						{/each}
					</span>
				</div>

				<div class="px-5 py-6 sm:px-8">
					<Hints
						hints={game.status === 'playing' ? game.visibleHints : game.current.descriptions}
					/>

					{#if game.guesses.length > 0}
						<ul class="mt-6 flex flex-wrap gap-2" aria-label="Your guesses">
							{#each game.guesses as id (id)}
								<li
									class="border-2 border-ink px-3 py-1 text-sm {id === game.current.id
										? 'bg-good text-white'
										: 'line-through opacity-60'}"
								>
									{titleOf(id)}
								</li>
							{/each}
						</ul>
					{/if}
				</div>

				<div class="perforation px-5 py-6 sm:px-8">
					{#if game.status === 'playing'}
						<div class="flex flex-col gap-3">
							<Guess
								movies={game.movies}
								exclude={game.guesses}
								onguess={(id) => game?.guess(id)}
							/>
							<div class="flex items-center justify-between text-sm">
								<span>{game.guessesLeft} of {MAX_GUESSES} guesses left</span>
								<button
									type="button"
									class="underline underline-offset-4"
									onclick={() => game?.giveUp()}
								>
									Give up
								</button>
							</div>
						</div>
					{:else}
						<section aria-live="polite" data-testid="result" class="flex flex-col gap-5">
							<div class="flex flex-wrap items-center justify-between gap-4">
								<div>
									<p class="text-xs font-bold tracking-widest uppercase opacity-60">Now showing</p>
									<p class="font-display text-3xl leading-tight font-extrabold sm:text-4xl">
										{game.current.title}
										<span class="text-lg font-normal opacity-70">({game.current.year})</span>
									</p>
								</div>
								{#if game.status === 'won'}
									<span class="stamp text-xl text-good">Admit one</span>
								{:else}
									<span class="stamp text-xl text-accent">Nope</span>
								{/if}
							</div>

							<p class="font-display text-lg">
								{#if game.status === 'won'}
									<span
										class="text-3xl font-extrabold text-gold [-webkit-text-stroke:1px_var(--color-ink)]"
										>+{game.lastPoints}</span
									>
									points, guessed on description {game.guesses.length}.
								{:else}
									No points. Streak lost.
								{/if}
							</p>

							<div class="flex flex-wrap gap-3">
								<button
									type="button"
									class="border-2 border-ink bg-ink px-5 py-2 font-bold text-paper shadow-[3px_3px_0_0_var(--color-accent)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
									onclick={next}
								>
									Next movie →
								</button>
								<button
									type="button"
									class="border-2 border-ink bg-card px-5 py-2 font-bold shadow-[3px_3px_0_0_var(--color-ink)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
									onclick={share}
								>
									{shared === 'copied' ? 'Copied!' : 'Share result'}
								</button>
							</div>

							{#if shared === 'failed'}
								<div>
									<p class="mb-1 text-sm">Copy this by hand:</p>
									<pre
										class="border-2 border-dashed border-ink p-3 font-mono text-sm whitespace-pre-wrap select-all">{game.shareText(
											location.origin
										)}</pre>
								</div>
							{/if}
						</section>
					{/if}
				</div>
			</article>
		{:else}
			<!-- Server render and first paint: an empty ticket, so the page never flashes blank. -->
			<article
				class="border-2 border-ink bg-card shadow-[6px_6px_0_0_var(--color-ink)]"
				aria-busy="true"
			>
				<div class="border-b-2 border-ink px-5 py-2 text-xs font-bold tracking-widest uppercase">
					Admit one · Nº ···
				</div>
				<div class="px-5 py-10 sm:px-8">
					<p class="font-mono text-lg opacity-60 sm:text-xl">Projector warming up…</p>
				</div>
				<div class="perforation px-5 py-6 sm:px-8">
					<div class="h-[52px] border-2 border-dashed border-ink/40"></div>
				</div>
			</article>
		{/if}
	</div>

	<aside class="flex flex-col gap-8">
		<section id="how" class="scroll-mt-4" aria-labelledby="how-heading">
			<h2 id="how-heading" class="mb-3 text-xs font-bold tracking-widest uppercase opacity-60">
				How it plays
			</h2>
			<ol class="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
				{#each steps as step, i (i)}
					{@const active = game?.status === 'playing' && game.hintLevel === i + 1}
					<li
						class="border-2 px-4 py-3 transition-colors {active
							? 'border-ink bg-card'
							: 'border-dashed border-ink/40'}"
					>
						<p class="flex items-baseline justify-between gap-2">
							<span
								class="font-display text-3xl font-extrabold text-gold [-webkit-text-stroke:1px_var(--color-ink)] [paint-order:stroke_fill]"
								>{step.points}</span
							>
							<span class="text-[0.65rem] font-bold tracking-widest uppercase opacity-60"
								>Description {i + 1}</span
							>
						</p>
						<p class="mt-1 text-sm leading-snug opacity-80">{step.text}</p>
					</li>
				{/each}
			</ol>
		</section>

		<section id="coming-soon" class="scroll-mt-4" aria-labelledby="soon-heading">
			<h2 id="soon-heading" class="mb-3 text-xs font-bold tracking-widest uppercase opacity-60">
				Coming attractions
			</h2>
			<ul class="border-2 border-ink bg-card shadow-[4px_4px_0_0_var(--color-ink)]">
				{#each comingSoon as item, i (item.title)}
					<li class="px-4 py-3 {i > 0 ? 'border-t-2 border-dashed border-ink/40' : ''}">
						<p class="font-display text-lg font-extrabold">{item.title}</p>
						<p class="text-sm leading-snug opacity-75">{item.text}</p>
					</li>
				{/each}
			</ul>
		</section>
	</aside>
</main>
