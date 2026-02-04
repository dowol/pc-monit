import {type BuildEnvironmentOptions, defineConfig, type PluginOption} from 'vite'
import react from '@vitejs/plugin-react-swc'
import * as path from "node:path";


const build: BuildEnvironmentOptions = {
    outDir: path.resolve(import.meta.dirname, '../dist/client')
}

const plugins: PluginOption[] = [react() as PluginOption];

export default defineConfig(({mode}) => {
    return {
        server: {
            proxy: mode === 'development' ? {
                '/api': {
                    target: 'http://localhost:3000/',
                    changeOrigin: true
                }
            } : undefined
        },
        build, plugins
    }
})