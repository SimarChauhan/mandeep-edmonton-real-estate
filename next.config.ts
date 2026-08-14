import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repositoryBasePath = "/mandeep-edmonton-real-estate";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : undefined,
  assetPrefix: isGitHubPages ? `${repositoryBasePath}/` : undefined,
  trailingSlash: isGitHubPages,
};

export default nextConfig;
