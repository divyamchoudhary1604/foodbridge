# 🎓 FoodBridge – Syllabus Alignment & Viva Guide

This guide maps **FoodBridge** directly to your React / Frontend Engineering syllabus using simple, easy-to-explain file references.

---

## 📋 Syllabus Topic-by-Topic Code Map

| Syllabus Topic | Where It Is in FoodBridge |
|---|---|
| **HTML, CSS, JS, DOM, React, React Router, Layout, Context API, Forms** | `src/App.jsx`, `src/components/Navbar.jsx`, `src/context/AuthContext.jsx`, `src/context/FoodContext.jsx`, `src/pages/DonateFood.jsx` |
| **Modal, Tabs, Dropdowns, Toast Notifications** | `src/components/common/Modal.jsx`, `src/components/common/Tabs.jsx`, `src/components/common/SelectField.jsx`, `src/context/ToastContext.jsx` |
| **Search, Filter, Sort Patterns** | `src/pages/FoodList.jsx`, `src/components/SearchBar.jsx`, `src/components/FilterBar.jsx` |
| **Mini Project: Registration Form with Validation** | `src/pages/Register.jsx` (name, email regex, 10-digit phone, password strength, role) |
| **Consuming REST APIs (`fetch` & `axios`), Loading, Retry, Error Handling** | `src/pages/RecipeIdeas.jsx` (`fetch`), `src/services/api.js` (`axios`), `src/hooks/useFetch.js` |
| **Pagination, Infinite Scroll, Debounce** | `src/components/common/Pagination.jsx`, `src/pages/FoodList.jsx` (`IntersectionObserver` Infinite Scroll toggle), `src/hooks/useDebounce.js` |
| **CRUD App Workflows** | `src/context/FoodContext.jsx`, `src/pages/DonateFood.jsx`, `src/pages/dashboard/MyDonations.jsx` |
| **Working with Third-Party APIs / GitHub Profile Viewer** | `src/pages/GitHubViewer.jsx` (`/github`), `src/pages/RecipeIdeas.jsx` (`/recipes`) |
| **Testing with Jest & React Testing Library (Unit, Integration, UI) + Tested Dashboard Component Set** | `jest.config.cjs`, `src/utils/__tests__/donationHelpers.test.js`, `src/components/__tests__/DashboardComponents.test.jsx`, `src/pages/dashboard/__tests__/DashboardOverview.test.jsx`, `src/pages/__tests__/Register.test.jsx`, `src/pages/__tests__/FoodList.test.jsx`, `src/pages/__tests__/GitHubViewer.test.jsx` |
| **Performance Optimization: Memoization, Lazy Loading, Code Splitting, Re-renders** | `src/App.jsx` (`React.lazy` + `Suspense`), `src/components/DashboardCard.jsx` (`React.memo`), `src/components/DonationStatusBadge.jsx` (`React.memo`), `src/components/StatusBadge.jsx` (`React.memo`), `src/components/FoodCard.jsx` (`React.memo`), `useMemo` & `useCallback` |
| **Production Best Practices, Env Vars, Vercel/Netlify Deployment** | `src/components/common/ErrorBoundary.jsx`, `src/config/env.js`, `.env.example`, `vercel.json`, `netlify.toml` |

---

## 🎯 Quick Viva Explanations

1. **How does Infinite Scroll work in `FoodList.jsx`?**
   - Users can switch between **Pages** (Pagination) and **Infinite Scroll**.
   - In Infinite Scroll mode, an `IntersectionObserver` watches an invisible `loadMoreRef` element at the bottom of the list and automatically increases `visibleCount` by `ENV.ITEMS_PER_PAGE` when it comes into view.
2. **How do you demonstrate both `fetch` and `axios`?**
   - `RecipeIdeas.jsx` and `useFetch.js` use the native `fetch()` API.
   - `src/services/api.js` configures `axios.create()` with `ENV.GITHUB_API_URL` and powers `GitHubViewer.jsx` (`/github`).
3. **How do you optimize performance and code splitting?**
   - **Code Splitting / Lazy Loading:** `App.jsx` loads secondary pages with `React.lazy()` and `<Suspense fallback={<PageLoader />}>`, splitting the build into smaller JS chunks.
   - **Memoization:** `React.memo` wraps `DashboardCard`, `DonationStatusBadge`, `StatusBadge`, and `FoodCard` so cards/badges do not re-render when unrelated parent state changes; `useMemo` caches filtered lists and stats.
4. **How is the app tested?**
   - Run `npm test` (Jest + React Testing Library).
   - **Unit Tests:** `donationHelpers.test.js` tests pure lifecycle functions.
   - **UI Tests:** `DashboardComponents.test.jsx` tests `DashboardCard`, `DonationStatusBadge`, and `StatusBadge`.
   - **Integration Tests:** `DashboardOverview.test.jsx`, `Register.test.jsx`, `FoodList.test.jsx`, and `GitHubViewer.test.jsx` test multi-component flows with Router, Context, Redux, and mocked APIs.
5. **How are environment variables and deployment configured?**
   - Vite reads `VITE_*` keys in `src/config/env.js` (documented in `.env.example`).
   - `vercel.json` and `netlify.toml` redirect all client routes to `index.html` so React Router works on refresh.
