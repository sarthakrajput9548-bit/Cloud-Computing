import { execSync } from "node:child_process";

let gitCommit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || process.env.NEXT_PUBLIC_COMMIT_SHA || "";
if (!gitCommit) {
  try {
    gitCommit = execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    gitCommit = "dev";
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    BUILD_COMMIT_SHA: gitCommit,
  },
};

export default nextConfig;
