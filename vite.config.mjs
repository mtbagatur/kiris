import { defineConfig } from 'vite';

const virtualGameId = 'virtual:kiris-native-game';
const resolvedGameId = '\0kiris-native-game';
let gameSource = '';

const nativeGamePlugin = {
  name: 'kiris-native-game',
  enforce: 'pre',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      const match = html.match(/<script>\s*([\s\S]*?)\s*<\/script>/);
      if (!match) throw new Error('Kiriş oyun betiği index.html içinde bulunamadı');
      gameSource = match[1];
      return html.replace(match[0], '<script type="module" src="/native-entry.js"></script>');
    },
  },
  resolveId(id) {
    if (id === virtualGameId) return resolvedGameId;
  },
  load(id) {
    if (id !== resolvedGameId) return;
    return [
      "import { Capacitor } from '@capacitor/core';",
      "import { Haptics, ImpactStyle } from '@capacitor/haptics';",
      "import { StatusBar, Style } from '@capacitor/status-bar';",
      "import { App } from '@capacitor/app';",
      "import { KeepAwake } from '@capacitor-community/keep-awake';",
      'window.KirisNative = { Capacitor, Haptics, ImpactStyle, StatusBar, Style, App, KeepAwake };',
      gameSource,
    ].join('\n');
  },
};

export default defineConfig({
  base: './',
  plugins: [nativeGamePlugin],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false
  }
});
