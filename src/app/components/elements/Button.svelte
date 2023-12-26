<script lang="ts">
    import { createEventDispatcher } from "svelte";

    export let text: string = null;
    export let disabled: boolean = false;
    export let selected: boolean = false;
    export let size: string = 'md';

    let clazz = null;
	export { clazz as class };

    const dispatch = createEventDispatcher();

    const getSizeClasses = (size: string) =>
    {
        switch(size)
        {
            case 'md': return 'py-2';
            case 'sm': return 'py-1 text-sm';
        }
    }
</script>
<button {disabled} class="bg-gray-600 shadow text-white transition hover:bg-gray-400 flex justify-center items-center px-3 {clazz} {getSizeClasses(size)} { disabled ? ' opacity-50 cursor-not-allowed' : '' }" class:bg-secondary={ selected } on:click={() => dispatch("click")}>
    <slot></slot>
    {text || ''}
</button>