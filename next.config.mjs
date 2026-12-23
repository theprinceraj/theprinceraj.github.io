/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        unoptimized: false,
    },
    turbopack: {
        rules: {
            "*.svg": {
                loaders: ["@svgr/webpack"],
                as: "*.js",
            },
        },
    },
    // The freelance subdomain serves /freelance at its root. Works locally at http://freelance.localhost:4000
    async rewrites() {
        return {
            beforeFiles: [
                {
                    source: "/",
                    has: [{ type: "host", value: "freelance\\..*" }],
                    destination: "/freelance",
                },
            ],
        };
    },
};

export default nextConfig;
