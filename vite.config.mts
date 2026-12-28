import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import preprocessor from 'svelte-preprocess';
import path from 'path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
    plugins: [
        svelte({
            preprocess: preprocessor()
        })
    ],
    resolve: {
        alias: {
            "core": path.resolve(root, 'src/core'),
            "components": path.resolve(root, 'src/app/components')
        }
    },
    optimizeDeps: { exclude: ["svelte-navigator"] },
});