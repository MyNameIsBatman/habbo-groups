<script lang="ts">
    export let url: string;
    export let target: string = '';
</script>
<a href={url} target={target} class="hover:text-secondary transition underline">
    <slot></slot>
</a>