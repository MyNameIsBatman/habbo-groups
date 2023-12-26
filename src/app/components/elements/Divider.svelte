<script lang="ts">
    import { Lang } from "core";

    export let text: string = null;
</script>
<div class="flex items-center w-full">
    <div class="w-full border"></div>
    {#if text != null}<div class="whitespace-nowrap px-5 text-gray-muted">{ Lang(text) }</div>{/if}
    <div class="w-full border"></div>
</div>