import {defineConfig} from "vite";
import vue from "@vitejs/plugin-vue";
import Components from 'unplugin-vue-components/vite';


import {viteStaticCopy} from "vite-plugin-static-copy";

import WindiCSS from 'vite-plugin-windicss'
import vueDevTools from 'vite-plugin-vue-devtools'

import path from "path"
import {IduxResolver} from "unplugin-vue-components/resolvers";
import VueRouter from 'unplugin-vue-router/vite'

// @ts-expect-error process is a nodejs global
const host = process.env.TAURI_DEV_HOST;

// https://vitejs.dev/config/
export default defineConfig(async () => ({
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "src")
        }
    },
    plugins: [VueRouter({
        logs: true,
        routesFolder: [
            {
                src: 'src/pages',
                // make sure to exclude nested folders that are handled by other rules
                // or you will have the same route registered twice
                exclude: 'src/pages/table',
            },
            {
                src: 'src/pages/table',
                path: 'table/[lang]/',
            },
        ],
    }),  Components({
        resolvers: [
            IduxResolver({importStyle: 'css', importStyleTheme: 'default'})
        ]
    }), WindiCSS(), vueDevTools(), viteStaticCopy({
        targets: [
            {
                src: "./node_modules/@idux/components/icon/assets/*.svg",
                dest: "idux-icons",
            },
        ],
    }),vue()],

    // Vite options tailored for Tauri development and only applied in `tauri dev` or `tauri build`
    //
    // 1. prevent vite from obscuring rust errors
    clearScreen: false,
    // 2. tauri expects a fixed port, fail if that port is not available
    server: {
        port: 1420,
        strictPort: true,
        host: host || false,
        hmr: host
            ? {
                protocol: "ws",
                host,
                port: 1421,
            }
            : undefined,
        watch: {
            // 3. tell vite to ignore watching `src-tauri`
            ignored: ["**/src-tauri/**"],
        },
    },
}));
