/** @type {import('tailwindcss').Config} */
module.exports = {
    // mode: 'jit',
    purge: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
    theme: {
        extend: {
            important: true,
            borderWidth: {
                '1': '1px',
              },
            spacing: {
                '1': '1px',
            },
            colors: {
                'main': "#01509a",
                'colorBorder': '#bbb8b8d1',
                'bgBorder': '#efefefd1',
            },
        },
    },
    variants: {
        extend: {},
    },
    plugins: [],
    corePlugins: {
        preflight: false, // <== disable this!
    },
}
