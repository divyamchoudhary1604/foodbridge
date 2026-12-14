/**
 * Centralized environment configuration.
 * Reads Vite environment variables (VITE_*) with safe defaults.
 */
export const ENV = {
  APP_NAME: import.meta.env.VITE_APP_NAME || "FoodBridge",
  RECIPE_API_URL:
    import.meta.env.VITE_RECIPE_API_URL ||
    "https://www.themealdb.com/api/json/v1/1/search.php",
  GITHUB_API_URL:
    import.meta.env.VITE_GITHUB_API_URL || "https://api.github.com",
  ITEMS_PER_PAGE: Number(import.meta.env.VITE_ITEMS_PER_PAGE) || 6,
};
