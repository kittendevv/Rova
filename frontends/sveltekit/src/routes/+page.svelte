<script lang="ts">
	import type { PageProps } from './$types';
    import CheckSquareOffsetIcon from "phosphor-svelte/lib/CheckSquareOffsetIcon";
	let { data }: PageProps = $props();
</script>

<img src="/rova.svg" alt="logo" />

{#if data}
    <div class="grid grid-cols-2 gap-2">
       	{#each data.data as list}
            <div class="bg-base-200 rounded-xl flex items-center aspect-3/1">
                <CheckSquareOffsetIcon weight="bold" class="mr-1 size-8"/>
                <p class="text-xl">{list.name}</p>
            </div>
    	{/each}
    </div>
{:else}
	rip
{/if}
