<script lang="ts">
    export let width: number;
    export let height: number;
    export let username: string;
    export let params: string = 'size=m&head_direction=2&gesture=sml';
</script>
<div class="avatar-image" style="width: {width}px; height: {height}px; background-image: url(https://www.habbo.com.br/habbo-imaging/avatarimage?img_format=gif&user={username}&{params})"></div>
<style>
    .avatar-image {
        background-position: -10px -10px;
    }
</style>