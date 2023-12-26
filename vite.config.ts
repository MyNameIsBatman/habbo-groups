import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import preprocessor from 'svelte-preprocess';
import path from 'path';

export default defineConfig({
    plugins: [
        svelte({
            preprocess: preprocessor()
        })
    ],
    resolve: {
        alias: {
            "core": path.resolve(__dirname, 'src/core'),
            "components": path.resolve(__dirname, 'src/app/components')
        }
    },
    optimizeDeps: { exclude: ["svelte-navigator"] },
});