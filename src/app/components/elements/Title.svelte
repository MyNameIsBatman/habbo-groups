<script lang="ts">
    import { Lang } from "core";

    export let title: string;
    export let subtitle: string = null;
</script>
<div>
    <div class="text-2xl text-dark-3 font-bold">{ Lang(title) }</div>
    {#if subtitle != null}<div class="text-gray-muted">{ Lang(subtitle) }</div>{/if}
</div>