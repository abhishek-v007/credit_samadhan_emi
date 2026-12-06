import type { NextConfig } from "next";

/**
 * GitHub project Pages needs /credit_samadhan prefix.
 * Vercel serves from domain root — leave DEPLOY_TARGET unset there.
 */
const isGithubPages = process.env.DEPLOY_TARGET === "github-pages";
const repoName = "credit_samadhan";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGithubPages ? `/${repoName}` : "",
  assetPrefix: isGithubPages ? `/${repoName}/` : undefined,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
