<script lang="ts">
    let clazz = null;
	export { clazz as class };
</script>
<div class="container max-w-screen-lg mx-auto px-2  {clazz || ''}">
    <slot></slot>
</div>