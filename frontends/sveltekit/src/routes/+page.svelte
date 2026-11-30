<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<img src="/rova.svg" alt="logo" />

{#if data}
	{#each data.data as list}
		<p>{list.id}</p>
	{/each}
{:else}
	rip
{/if}