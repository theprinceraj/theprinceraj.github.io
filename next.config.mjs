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
    // Lets each site open the other in the background, which browsers only allow between subdomains that both agree to it
    async headers() {
        return [{ source: "/", headers: [{ key: "Supports-Loading-Mode", value: "credentialed-prerender" }] }];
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
