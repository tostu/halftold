<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { on } from 'svelte/events';
	import { Tween } from 'svelte/motion';
	import { backOut, cubicOut } from 'svelte/easing';
	import { scale, type TransitionConfig } from 'svelte/transition';
	import { Game, MAX_GUESSES, POINTS } from '#lib/game.svelte.js';
	import { confetti, hop, motionOK, shake, slideIn } from '#lib/fx.js';
	import { sfx } from '#lib/sfx.svelte.js';
	import Guess from '#lib/components/Guess.svelte';
	import Hints from '#lib/components/Hints.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// Created client-side only: random pick + localStorage would mismatch SSR output.
	let game = $state<Game>();
	let shared = $state<'idle' | 'copied' | 'failed'>('idle');
	let ticketEl = $state<HTMLElement>();
	let stubEl = $state<HTMLElement>();
	/** Points won this round, counted up on the result card. */
	const wonPoints = new Tween(0, { duration: 700, easing: cubicOut });

	onMount(() => {
		game = new Game({ puzzles: data.puzzles, titles: data.titles });
		wonPoints.set(game.lastPoints, { duration: 0 });
		// Audio may only start after a gesture; the first click or key press unlocks it.
		const unlock = () => void sfx.unlock();
		const offs = [on(window, 'pointerdown', unlock), on(window, 'keydown', unlock)];
		return () => offs.forEach((off) => off());
	});

	const titleOf = (id: string) => data.titles.find((t) => t.id === id)?.title ?? id;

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

	function guess(id: string) {
		if (!game) return;
		const before = game.guesses.length;
		game.guess(id);
		if (game.guesses.length === before) return;
		if (game.status === 'won') celebrate();
		else if (game.status === 'lost') lose();
		else {
			sfx.tear();
			shake(ticketEl, 5);
		}
	}

	function giveUp() {
		if (game?.status !== 'playing') return;
		game.giveUp();
		lose();
	}

	async function celebrate() {
		if (!game) return;
		sfx.win();
		wonPoints.set(0, { duration: 0 });
		wonPoints.target = game.lastPoints;
		hop(ticketEl);
		await tick();
		const seg = stubEl?.querySelector<HTMLElement>('[data-seg="won"]');
		const box = (seg ?? ticketEl)?.getBoundingClientRect();
		if (box) confetti(box.left + box.width / 2, box.top + box.height / 2);
	}

	function lose() {
		sfx.tear();
		sfx.lose();
		shake(ticketEl, 10);
	}

	function next() {
		shared = 'idle';
		game?.next();
		sfx.reel();
		slideIn(ticketEl);
	}

	/** A quick swell when a stat changes. */
	function pop(node: HTMLElement): TransitionConfig {
		return {
			duration: motionOK() ? 450 : 0,
			tick: (t) => {
				node.style.scale = String(1 + 0.45 * Math.sin(Math.PI * t));
			}
		};
	}
</script>

<svelte:head>
	<title>Play – Halftold</title>
</svelte:head>

<SiteHeader>
	{#snippet end()}
		<div class="flex items-center gap-1.5">
			<dl class="flex gap-1.5" aria-label="Your stats">
				{#each stats as stat (stat.id)}
					<div class="flex items-baseline gap-1.5 rounded-full bg-paper px-3.5 py-2 text-sm">
						<dt class="opacity-60">{stat.label}</dt>
						<dd class="font-bold tabular-nums" data-testid={game ? stat.id : undefined}>
							{#key stat.value}<span class="inline-block" in:pop>{game ? stat.value : '–'}</span
								>{/key}
						</dd>
					</div>
				{/each}
			</dl>
			<button
				type="button"
				class="grid size-9 place-items-center rounded-full bg-paper transition hover:brightness-95 active:scale-95"
				aria-label="Sound"
				aria-pressed={!sfx.muted}
				title={sfx.muted ? 'Sound off' : 'Sound on'}
				onclick={() => sfx.toggle()}
			>
				<svg
					viewBox="0 0 24 24"
					class="size-[18px]"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M4 9h3l5-4v14l-5-4H4z" fill="currentColor" />
					{#if sfx.muted}
						<path d="m16 9 5 6m0-6-5 6" />
					{:else}
						<path d="M16 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13" />
					{/if}
				</svg>
			</button>
		</div>
	{/snippet}
</SiteHeader>

<main class="shell pt-16 sm:pt-24">
	<div class="mb-8 flex flex-wrap items-end justify-between gap-4">
		<h1 class="font-display text-4xl font-black sm:text-5xl">Tonight's feature</h1>
		<p class="text-sm opacity-60">Guess sooner, score more: {POINTS.join(' · ')}</p>
	</div>

	<div
		bind:this={ticketEl}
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
					<Hints hints={game.visibleHints} />

					{#if game.guesses.length > 0}
						<ul class="mt-8 flex flex-wrap gap-2" aria-label="Your guesses">
							{#each game.guesses as id (id)}
								<li
									in:scale={{ start: 0.6, duration: 260, easing: backOut }}
									class="rounded-full px-3.5 py-1 text-sm {id === game.solution?.id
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
							<Guess titles={data.titles} exclude={game.guesses} onguess={guess} />
							<div class="mt-3 flex items-center justify-between text-sm opacity-70">
								<span>{game.guessesLeft} of {MAX_GUESSES} guesses left</span>
								<button
									type="button"
									class="rounded-full px-3 py-1 hover:bg-ticket-ink/8"
									onclick={giveUp}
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
											{game.solution?.title}
											<span class="text-xl font-normal opacity-60">({game.solution?.year})</span>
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
											>+{Math.round(wonPoints.current)}</strong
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
				bind:this={stubEl}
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
							data-seg={seg}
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
