<script lang="ts">
	import { resolve } from '$app/paths';
	import { movies } from '#lib/data/movies.js';
	import { POINTS } from '#lib/game.svelte.js';
	import DemoScreen from '#lib/components/DemoScreen.svelte';
	import Logo from '#lib/components/Logo.svelte';
	import Stripes from '#lib/components/Stripes.svelte';

	const sample = movies.find((m) => m.id === 'home-alone') ?? movies[0];
	const example = movies.find((m) => m.id === 'jaws') ?? movies[0];
	let revealed = $state(false);

	const steps = [
		{
			title: 'The dumbest one',
			text: 'Technically true, wildly unhelpful. Nail it here for full points.'
		},
		{ title: 'A little less bad', text: 'Wrong guess? The second description names the setting.' },
		{
			title: 'Basically a giveaway',
			text: 'Last chance. If you miss this one, the ticket is void.'
		}
	];

	const programme = [
		{
			title: 'The endless feature',
			text: `${movies.length} films in random order. Play as long as your streak survives.`,
			status: 'now'
		},
		{
			title: 'Daily round',
			text: 'Same movie for everyone, once a day. Compare tickets with friends.',
			status: 'soon'
		},
		{
			title: 'Streamer mode',
			text: 'Your Twitch chat guesses along. Streamer vs. chat, live.',
			status: 'soon'
		},
		{
			title: 'Tell it badly',
			text: 'You explain a movie terribly. Your chat has to get it.',
			status: 'soon'
		}
	] as const;

	const nav = [
		{ href: '#how', label: 'How it plays' },
		{ href: '#programme', label: 'Programme' },
		{ href: '#sample', label: 'Try one' }
	];
</script>

<header class="px-4 pt-4 sm:px-6">
	<div
		class="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full bg-card py-2 pr-2 pl-5 shadow-sm ring-1 ring-ink/5"
	>
		<a href={resolve('/')} class="text-2xl" aria-label="Halftold home"><Logo /></a>
		<nav aria-label="Main" class="hidden items-center gap-1 md:flex">
			{#each nav as link (link.href)}
				<a class="rounded-full px-4 py-2 text-sm hover:bg-paper" href={link.href}>{link.label}</a>
			{/each}
		</nav>
		<a
			href={resolve('/play')}
			class="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:brightness-110"
		>
			Play now
		</a>
	</div>
</header>

<main class="mx-auto w-full max-w-6xl px-4 sm:px-6">
	<!-- Hero -->
	<section class="grid items-center gap-14 pt-16 pb-8 sm:pt-24 lg:grid-cols-[1.05fr_1fr]">
		<div>
			<p
				class="mb-6 inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-sm ring-1 ring-ink/5"
			>
				<span class="size-2 rounded-full bg-accent"></span>
				A movie guessing game
			</p>
			<h1 class="font-display text-6xl leading-[0.92] font-black sm:text-7xl lg:text-[6.5rem]">
				Movies,<br />badly <span class="text-accent">told.</span>
			</h1>
			<p class="mt-7 max-w-md text-lg leading-relaxed opacity-75">
				Guess the film from the worst possible summary. Three descriptions, each a little less
				terrible. The sooner you get it, the more points you keep.
			</p>
			<div class="mt-9 flex flex-wrap items-center gap-3">
				<a
					href={resolve('/play')}
					class="rounded-full bg-accent px-7 py-4 text-lg font-medium text-white transition hover:brightness-110 active:scale-[0.98]"
				>
					Play tonight's feature →
				</a>
				<a href="#how" class="rounded-full px-6 py-4 text-lg font-medium hover:bg-card">
					How it plays
				</a>
			</div>
		</div>

		<div class="relative pt-16 sm:pt-20">
			<Stripes class="absolute -top-2 right-6 w-48 sm:w-64" />
			<div class="relative">
				<DemoScreen />
			</div>
		</div>
	</section>

	<!-- How it plays -->
	<section id="how" class="scroll-mt-24 pt-28" aria-labelledby="how-heading">
		<h2
			id="how-heading"
			class="max-w-2xl font-display text-4xl leading-tight font-black sm:text-5xl"
		>
			Three descriptions. Each one less terrible.
		</h2>
		<ol class="mt-12 grid gap-5 md:grid-cols-3">
			{#each steps as step, i (i)}
				<li class="flex flex-col rounded-[28px] bg-card p-7 ring-1 ring-ink/5">
					<p class="flex items-baseline justify-between">
						<span class="font-display text-6xl leading-none font-black text-accent"
							>{POINTS[i]}</span
						>
						<span class="text-sm opacity-60">points</span>
					</p>
					<h3 class="mt-6 font-display text-xl font-bold">{step.title}</h3>
					<p class="mt-2 leading-relaxed opacity-75">{step.text}</p>
					<p class="mt-6 rounded-2xl bg-paper p-4 font-mono leading-snug">
						“{example.descriptions[i]}”
					</p>
				</li>
			{/each}
		</ol>
	</section>

	<!-- Programme -->
	<section id="programme" class="scroll-mt-24 pt-28" aria-labelledby="programme-heading">
		<div class="flex flex-wrap items-end justify-between gap-4">
			<h2 id="programme-heading" class="font-display text-4xl font-black sm:text-5xl">
				The programme
			</h2>
			<p class="opacity-60">Now showing and coming attractions</p>
		</div>
		<ul class="mt-10 divide-y divide-ink/10 rounded-[28px] bg-card px-6 ring-1 ring-ink/5 sm:px-8">
			{#each programme as item (item.title)}
				<li class="grid items-center gap-3 py-6 sm:grid-cols-[150px_1fr_auto] sm:gap-8">
					<span>
						{#if item.status === 'now'}
							<span class="rounded-full bg-accent px-3 py-1 text-sm font-medium text-white"
								>Now showing</span
							>
						{:else}
							<span class="rounded-full px-3 py-1 text-sm ring-1 ring-ink/20">Coming soon</span>
						{/if}
					</span>
					<div>
						<h3 class="font-display text-2xl font-bold">{item.title}</h3>
						<p class="mt-1 opacity-70">{item.text}</p>
					</div>
					{#if item.status === 'now'}
						<a
							href={resolve('/play')}
							class="justify-self-start rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper sm:justify-self-end"
							>Take a seat →</a
						>
					{/if}
				</li>
			{/each}
		</ul>
	</section>

	<!-- Sample -->
	<section
		id="sample"
		class="grid scroll-mt-24 items-center gap-12 pt-28 lg:grid-cols-[1fr_1.1fr]"
		aria-labelledby="sample-heading"
	>
		<div>
			<h2 id="sample-heading" class="font-display text-4xl leading-tight font-black sm:text-5xl">
				Try one before you buy a ticket.
			</h2>
			<p class="mt-5 max-w-md text-lg leading-relaxed opacity-75">
				All three descriptions at once, no points at stake. Got it? The real game hands them out one
				at a time.
			</p>
		</div>

		<div class="rounded-[28px] bg-ticket p-7 text-ticket-ink shadow-xl shadow-ticket-ink/10 sm:p-9">
			<p class="mb-6 flex items-center justify-between text-sm">
				<span class="font-display text-lg font-bold">Admit one</span>
				<span class="font-mono opacity-60">Nº 000000</span>
			</p>
			<ol class="space-y-4 font-mono text-lg leading-snug">
				{#each sample.descriptions as line, i (i)}
					<li class="flex gap-3">
						<span class="opacity-40">{i + 1}.</span>
						<span>{line}</span>
					</li>
				{/each}
			</ol>
			<div
				class="mt-8 flex min-h-14 items-center border-t-2 border-dashed border-ticket-ink/20 pt-6"
			>
				{#if revealed}
					<p class="flex flex-wrap items-center gap-4">
						<span class="font-display text-3xl font-black">{sample.title}</span>
						<span class="stamp text-lg text-good">Admit one</span>
					</p>
				{:else}
					<button
						type="button"
						class="rounded-full px-5 py-2.5 font-medium ring-2 ring-ticket-ink/15 transition hover:bg-ticket-ink/5"
						onclick={() => (revealed = true)}
					>
						Reveal the film
					</button>
				{/if}
			</div>
		</div>
	</section>

	<!-- Closing call -->
	<section class="pt-28">
		<div
			class="relative overflow-hidden rounded-[36px] bg-accent px-8 py-14 text-white sm:px-14 sm:py-20"
		>
			<h2 class="max-w-xl font-display text-4xl leading-tight font-black sm:text-6xl">
				The projector's warm.
			</h2>
			<p class="mt-4 max-w-md text-lg opacity-90">No sign-up. Just bad descriptions.</p>
			<a
				href={resolve('/play')}
				class="mt-8 inline-block rounded-full bg-white px-7 py-4 text-lg font-medium text-accent transition hover:bg-ticket active:scale-[0.98]"
			>
				Take your seat →
			</a>
			<span
				class="pointer-events-none absolute -right-10 -bottom-16 size-72 rounded-full border-[28px] border-white/15"
				aria-hidden="true"
			></span>
		</div>
	</section>
</main>
