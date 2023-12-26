<script lang="ts">
    let clazz;
	export { clazz as class };
</script>
<div class="w-full shadow bg-container {clazz || ''}">
    <slot></slot>
</div>
<style>
    .bg-container {
        border-image-source: var(--image-bg);
        border-image-slice: 9 8 9 8 fill;
        border-image-width: 9px 8px 9px 8px;
        border-image-repeat: repeat repeat;
    }
</style>