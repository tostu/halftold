<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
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

	const stats = $derived([
		{ label: 'Streak', value: game?.streak ?? 0, id: 'streak' },
		{ label: 'Best', value: game?.best ?? 0, id: 'best' },
		{ label: 'Score', value: game?.score ?? 0, id: 'score' }
	]);

	/** Stub segments ripped off: one per wrong guess, all of them on a loss. */
	const torn = $derived.by(() => {
		if (!game) return 0;
		if (game.status === 'lost') return MAX_GUESSES;
		if (game.status === 'won') return game.guesses.length - 1;
		return game.guesses.length;
	});

	function segmentState(i: number) {
		if (!game) return 'future';
		if (i < torn) return 'torn';
		if (game.status === 'won' && i === game.guesses.length - 1) return 'won';
		if (game.status === 'playing' && i === game.hintLevel - 1) return 'active';
		return 'future';
	}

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

<svelte:head>
	<title>Play – Halftold</title>
</svelte:head>

<header class="px-4 pt-4 sm:px-6">
	<div
		class="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-3xl bg-card py-2 pr-2 pl-5 shadow-sm ring-1 ring-ink/5 sm:rounded-full"
	>
		<a href={resolve('/')} class="text-2xl" aria-label="Halftold home"><Logo /></a>
		<dl class="flex gap-1.5" aria-label="Your stats">
			{#each stats as stat (stat.id)}
				<div class="flex items-baseline gap-1.5 rounded-full bg-paper px-3.5 py-1.5 text-sm">
					<dt class="opacity-60">{stat.label}</dt>
					<dd class="font-bold tabular-nums" data-testid={game ? stat.id : undefined}>
						{game ? stat.value : '–'}
					</dd>
				</div>
			{/each}
		</dl>
	</div>
</header>

<main class="mx-auto w-full max-w-4xl px-4 pt-12 sm:px-6 sm:pt-16">
	<div class="mb-8 flex flex-wrap items-end justify-between gap-4">
		<h1 class="font-display text-4xl font-black sm:text-5xl">Tonight's feature</h1>
		<p class="text-sm opacity-60">Guess sooner, score more: {POINTS.join(' · ')}</p>
	</div>

	<div
		class="drop-shadow-[0_24px_40px_rgb(107_58_34/0.22)] dark:drop-shadow-[0_0_60px_rgb(246_234_210/0.12)]"
	>
		<article
			class="ticket grid sm:grid-cols-[1fr_136px]"
			style:--cut-at="calc(100% - 136px)"
			style:--cut-y="calc(100% - 104px)"
			aria-label={game ? `Round ${game.round}` : 'Loading'}
			aria-busy={!game}
		>
			<div class="min-w-0 px-6 py-6 sm:px-10 sm:py-8">
				<p class="mb-8 flex items-center justify-between gap-4 text-sm">
					<span class="font-display text-lg font-bold">Admit one</span>
					<span class="font-mono opacity-60"
						>Nº {game ? String(game.round).padStart(6, '0') : '······'}</span
					>
				</p>

				{#if game}
					<Hints
						hints={game.status === 'playing' ? game.visibleHints : game.current.descriptions}
					/>

					{#if game.guesses.length > 0}
						<ul class="mt-8 flex flex-wrap gap-2" aria-label="Your guesses">
							{#each game.guesses as id (id)}
								<li
									class="rounded-full px-3.5 py-1 text-sm {id === game.current.id
										? 'bg-good text-white'
										: 'bg-ticket-ink/8 line-through opacity-70'}"
								>
									{titleOf(id)}
								</li>
							{/each}
						</ul>
					{/if}

					<div class="mt-10">
						{#if game.status === 'playing'}
							<Guess
								movies={game.movies}
								exclude={game.guesses}
								onguess={(id) => game?.guess(id)}
							/>
							<div class="mt-3 flex items-center justify-between text-sm opacity-70">
								<span>{game.guessesLeft} of {MAX_GUESSES} guesses left</span>
								<button
									type="button"
									class="rounded-full px-3 py-1 hover:bg-ticket-ink/8"
									onclick={() => game?.giveUp()}
								>
									Give up
								</button>
							</div>
						{:else}
							<section
								aria-live="polite"
								data-testid="result"
								class="rounded-3xl bg-white/60 p-6 sm:p-8"
							>
								<div class="flex flex-wrap items-center justify-between gap-6">
									<div>
										<p class="text-sm opacity-60">The film was</p>
										<p class="font-display text-3xl leading-tight font-black sm:text-4xl">
											{game.current.title}
											<span class="text-xl font-normal opacity-60">({game.current.year})</span>
										</p>
									</div>
									{#if game.status === 'won'}
										<span class="stamp text-2xl text-good">Admit one</span>
									{:else}
										<span class="stamp text-2xl text-accent">Nope</span>
									{/if}
								</div>

								<p class="mt-4 text-lg">
									{#if game.status === 'won'}
										<strong class="font-display text-2xl font-black text-accent"
											>+{game.lastPoints}</strong
										>
										points, guessed on description {game.guesses.length}.
									{:else}
										No points. Streak lost.
									{/if}
								</p>

								<div class="mt-6 flex flex-wrap gap-3">
									<button
										type="button"
										class="rounded-full bg-accent px-6 py-3 font-medium text-white transition hover:brightness-110 active:scale-[0.98]"
										onclick={next}
									>
										Next movie →
									</button>
									<button
										type="button"
										class="rounded-full px-6 py-3 font-medium ring-2 ring-ticket-ink/15 transition hover:bg-ticket-ink/5 active:scale-[0.98]"
										onclick={share}
									>
										{shared === 'copied' ? 'Copied!' : 'Share result'}
									</button>
								</div>

								{#if shared === 'failed'}
									<div class="mt-4">
										<p class="mb-1 text-sm">Copy this by hand:</p>
										<pre
											class="rounded-2xl bg-ticket-ink/5 p-4 font-mono text-sm whitespace-pre-wrap select-all">{game.shareText(
												location.origin
											)}</pre>
									</div>
								{/if}
							</section>
						{/if}
					</div>
				{:else}
					<!-- Server render and first paint: an empty ticket, so the page never flashes blank. -->
					<p class="caret font-mono text-xl opacity-60 sm:text-2xl">Projector warming up</p>
					<div class="mt-10 h-[58px] rounded-2xl border-2 border-dashed border-ticket-ink/15"></div>
				{/if}
			</div>

			<!-- The stub: one tear-off segment per description. -->
			<div
				class="flex h-[104px] items-center justify-center gap-2 border-t-2 border-dashed border-ticket-ink/25 px-6 sm:h-auto sm:flex-col sm:border-t-0 sm:border-l-2 sm:px-4 sm:py-8"
				role="group"
				aria-label="Points still on the ticket"
			>
				{#each POINTS as points, i (i)}
					{@const seg = segmentState(i)}
					<div
						class="flex-1 rounded-2xl border-2 border-dashed border-ticket-ink/15 sm:w-full sm:flex-none"
					>
						<div
							class="flex h-16 flex-col items-center justify-center rounded-[14px] transition-colors sm:h-20
							{seg === 'torn' ? 'torn bg-ticket-ink/10' : ''}
							{seg === 'active' ? 'bg-accent text-white' : ''}
							{seg === 'won' ? 'bg-good text-white' : ''}
							{seg === 'future' ? 'bg-ticket-ink/6' : ''}"
						>
							<span class="font-display text-2xl leading-none font-black">{points}</span>
							<span class="text-xs opacity-75">pts</span>
						</div>
					</div>
				{/each}
			</div>
		</article>
	</div>
</main>
