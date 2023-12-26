<script lang="ts">
    export let type: string;
    export let placeholder: string;
    export let icon: string = null;
    export let value: string = '';

    let clazz = null;
	export { clazz as class };
    
    const handleInput = e => {
        value = type.match(/^(number|range)$/)
        ? +e.target.value
        : e.target.value;
    };
</script>
<div class="text-dark-4">
    {#if icon != null}
        <div class="absolute p-2 pl-3 text-gray-500"><i class={icon} /></div>
    {/if}
    <input
        {type}
        {placeholder}
        {value}
        on:input={handleInput}
        class="{'bg-gray-200 px-3 py-2 w-full outline-none focus:shadow-inner transition' + (icon ? ' pl-9' : '') + ( ' ' + clazz || '') }"
    >
</div>