<script lang="ts">
	import type { Connection } from '$lib/feed/types';
	import { readableQuote } from '$lib/wikipedia/quote';
	import RelationIcon from './RelationIcon.svelte';

	let {
		connection,
		onNavigate
	}: {
		connection: Connection;
		/** Jump to the card this one came from. Absent when the source isn't in view. */
		onNavigate?: () => void;
	} = $props();

	const label = $derived(
		{
			// Neutral on purpose: on a first visit the app picks this article, not the reader.
			seed: 'Starting point',
			link: 'Linked from',
			related: 'Related to',
			surprise: 'Tangent from',
			dive: 'Dove in from'
		}[connection.relation]
	);

	const isSurprise = $derived(connection.relation === 'surprise');
	const isSeed = $derived(connection.relation === 'seed');
	const receipt = $derived(readableQuote(connection.because));
	const at = $derived(receipt?.sentence.indexOf(receipt.anchor) ?? -1);
</script>

<div
	class="flex items-center gap-2 text-xs font-medium tracking-wide
		{isSurprise ? 'text-spark' : isSeed ? 'text-accent' : 'text-muted'}"
>
	<RelationIcon relation={connection.relation} />

	<span>
		{label}{#if !isSeed}
			{#if onNavigate}
				<!-- `inline` keeps the coarse-pointer 44px min-height (app.css) from
				     inflating this in-line text button; it reads as a link, not a pill. -->
				<button
					type="button"
					onclick={onNavigate}
					title="Jump to {connection.fromTitle}"
					class="ml-1 inline text-xs font-medium text-ink
						normal-case underline decoration-transparent underline-offset-2
						transition-colors hover:text-accent hover:decoration-accent/60"
					>{connection.fromTitle}</button
				>
			{:else}
				<span class="ml-1 text-xs font-medium text-ink normal-case"
					>{connection.fromTitle}</span
				>
			{/if}
		{/if}
	</span>
</div>
{#if receipt && at >= 0}
	<blockquote class="mt-2 border-l-2 border-accent/40 pl-3 text-sm leading-relaxed text-muted">“{receipt.sentence.slice(0, at)}<strong class="font-medium text-ink">{receipt.anchor}</strong>{receipt.sentence.slice(at + receipt.anchor.length)}”</blockquote>
{/if}
