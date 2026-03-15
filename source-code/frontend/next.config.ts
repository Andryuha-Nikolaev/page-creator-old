import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		formats: ["image/webp", "image/avif"],
		remotePatterns: [
			{
				hostname: "**",
				pathname: "**",
			},
		],
		qualities: [90, 100],
	},
	reactCompiler: true,
	experimental: {
		useCache: true,
	},
};

if (process.env.NEXT_PUBLIC_BUILD_PROFILE !== "local") {
	nextConfig.output = "standalone";
}

export default nextConfig;
