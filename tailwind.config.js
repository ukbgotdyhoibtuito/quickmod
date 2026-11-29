/** Tailwind 설정 — npm run build:css 로 tailwind.css 를 다시 만든다. */
module.exports = {
    content: ['./index.html'],
    theme: {
        extend: {
            colors: {
                bg: "#000000",
                surface: "#18181B",
                line: "#2A2A2E",
                mute: "#9B9BA3",
                ink: "#FFFFFF",
                mint: "#21D67A",
                blue: "#3B9EFF",
                discord: "#5865F2",
            },
            fontFamily: {
                sans: ["Pretendard Variable", "Pretendard", "sans-serif"],
            },
        },
    },
};
