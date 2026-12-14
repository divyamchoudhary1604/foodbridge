import axios from "axios";
import { ENV } from "../config/env";

/**
 * Axios client for TheMealDB third-party recipe API.
 */
export const recipeApi = axios.create({
  baseURL: ENV.RECIPE_API_URL,
  timeout: 10000,
});

/**
 * Axios client for the GitHub REST API (used in GitHub Profile Viewer).
 */
export const githubApi = axios.create({
  baseURL: ENV.GITHUB_API_URL,
  timeout: 10000,
  headers: {
    Accept: "application/vnd.github+json",
  },
});

/**
 * Fetch a GitHub user's profile and top repositories in parallel.
 */
export async function fetchGitHubProfile(username) {
  const cleanUser = encodeURIComponent(username.trim());
  const [userRes, reposRes] = await Promise.all([
    githubApi.get(`/users/${cleanUser}`),
    githubApi.get(`/users/${cleanUser}/repos`, {
      params: { sort: "updated", per_page: 6 },
    }),
  ]);
  return {
    profile: userRes.data,
    repos: reposRes.data,
  };
}
