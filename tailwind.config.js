const plugin = require('tailwindcss/plugin');

module.exports = {
    mode: 'jit',
    purge: ['./index.html', './src/**/*.{svelte,js,ts}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                gray: {
                    'muted': '#808080',
                    'steel': '#f6f8fa'
                }
            }
        }
    },
    plugins: [
        plugin(function({ addUtilities }) {
            const newUtilities = {
                '.render-pixelated': {
                    'image-rendering':'pixelated'
                }
            }
    
            addUtilities(newUtilities, ['responsive', 'hover'])
        }),
        plugin(function({ addUtilities }) {
            const newUtilities = {
                '.render-pixelated': {
                  'image-rendering':'pixelated'
              }
            }
      
            addUtilities(newUtilities, ['responsive', 'hover'])
        }),
        plugin(function({ addUtilities }) {
            const newUtilities = {
                '.text-shadow': {
                  'text-shadow':'0 2px rgb(0 0 0 / 10%)'
              }
            }
      
            addUtilities(newUtilities, ['responsive', 'hover'])
        })
      ]
}
