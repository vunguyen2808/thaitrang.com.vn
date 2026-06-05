const nextConfig = {
    reactStrictMode: true,
    poweredByHeader: false,
    compress: true,

    eslint: {
        ignoreDuringBuilds: true,
    },

    images: {
        unoptimized: true,

        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'api.thaitrang.com.vn',
            },
            {
                protocol: 'https',
                hostname: 'thaitrang.com.vn',
            },
            {
                protocol: 'http',
                hostname: 'localhost',
                port: '8003',
            },
            {
                protocol: 'http',
                hostname: '192.168.1.217',
            },
        ],

        formats: ['image/avif', 'image/webp'],

        minimumCacheTTL: 60,
    },

    webpack(config) {
        config.module.rules.push({
            test: /\.svg$/,
            use: ['@svgr/webpack'],
        });

        return config;
    },
};

module.exports = nextConfig;
