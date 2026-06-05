const {BundleAnalyzerPlugin} = require('webpack-bundle-analyzer')
const WebpackBar = require('webpackbar')
const CracoAlias = require('craco-alias')

import.meta.env.BROWSER = 'none'

module.exports = {
    // webpack: {
    //     plugins: [
    //         new WebpackBar({profile: true}),
    //         ...(import.meta.env.VITE_REACT_APP_BASE_URL === 'development' ? [new BundleAnalyzerPlugin({openAnalyzer: false})] : []),
    //     ],
    // },
    plugins: [
        {
            plugin: CracoAlias,
            options: {
                source: 'tsconfig',
                baseUrl: './src/',
                tsConfigPath: './tsconfig.paths.json',
            },
        },
    ],
    style: {
        postcss: {
          plugins: [
            require('tailwindcss'),
            require('autoprefixer'),
          ],
        },
      },
}
