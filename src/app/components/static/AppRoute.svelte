<script lang="ts">
    import { Route } from "svelte-navigator";

    export let path: string = "";
    export let component: Function;
    export let middleware: Function[] = [];

    const doMiddleware = () =>
    {
        middleware.forEach((func) => func());

        return '';
    };
</script>
<Route {path}>
    {doMiddleware()}
    <svelte:component this={component} />
</Route>