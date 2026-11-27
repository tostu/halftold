<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import Logo from './Logo.svelte';

	/** Shared top bar. `end` replaces the default "Play now" button on the right. */
	let { end }: { end?: Snippet } = $props();

	const nav = [
		{ hash: '#how', label: 'How it plays' },
		{ hash: '#programme', label: 'Programme' },
		{ hash: '#sample', label: 'Try one' }
	];
</script>

<header class="pt-4">
	<div
		class="shell flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-3xl bg-card py-2 pr-2 pl-5 shadow-sm ring-1 ring-ink/5 sm:rounded-full"
	>
		<a href={resolve('/')} class="text-[1.7rem]" aria-label="Halftold home"><Logo /></a>
		<nav aria-label="Main" class="hidden items-center gap-1 lg:flex">
			{#each nav as link (link.hash)}
				<a class="rounded-full px-4 py-2 text-sm hover:bg-paper" href="{resolve('/')}{link.hash}"
					>{link.label}</a
				>
			{/each}
		</nav>
		{#if end}
			{@render end()}
		{:else}
			<a
				href={resolve('/play')}
				class="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:brightness-110"
			>
				Play now
			</a>
		{/if}
	</div>
</header>
