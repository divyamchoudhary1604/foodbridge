import { useState, useEffect, useCallback } from "react";
import useDebounce from "../hooks/useDebounce";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { fetchGitHubProfile } from "../services/api";

const SAMPLE_USERS = ["torvalds", "gaearon", "vercel", "facebook"];

/**
 * GitHub Profile Viewer (Third-Party REST API via Axios)
 * Demonstrates:
 * - Consuming third-party REST APIs with axios
 * - Debounced search input
 * - Loading, error, and retry states
 */
export default function GitHubViewer() {
  useDocumentTitle("GitHub Profile Viewer");

  const [username, setUsername] = useState("gaearon");
  const debouncedUsername = useDebounce(username, 450);

  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadProfile = useCallback(async (userToFetch) => {
    const trimmed = userToFetch.trim();
    if (!trimmed) {
      setProfile(null);
      setRepos([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await fetchGitHubProfile(trimmed);
      setProfile(data.profile);
      setRepos(data.repos || []);
    } catch (err) {
      setProfile(null);
      setRepos([]);
      if (err.response?.status === 404) {
        setError(`GitHub user "${trimmed}" was not found.`);
      } else {
        setError(err.message || "Failed to load GitHub profile. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile(debouncedUsername);
  }, [debouncedUsername, loadProfile]);

  return (
    <main className="container page-wrapper">
      <div className="page-header">
        <h1>🐙 GitHub Contributor Viewer</h1>
        <p>
          Explore open-source contributor profiles and repositories using the GitHub REST API.
        </p>
      </div>

      {/* Search & Quick Sample Chips */}
      <div style={{ maxWidth: "560px", margin: "0 auto 28px" }}>
        <input
          type="text"
          className="form-input"
          aria-label="Search GitHub username"
          placeholder="Enter GitHub username (e.g., gaearon, vercel)..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px", justifyContent: "center" }}>
          <span style={{ fontSize: "13px", color: "var(--color-text-muted)", alignSelf: "center" }}>
            Try:
          </span>
          {SAMPLE_USERS.map((sample) => (
            <button
              key={sample}
              type="button"
              className="secondary-button small-button"
              onClick={() => setUsername(sample)}
            >
              @{sample}
            </button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div role="status" style={{ textAlign: "center", padding: "40px 0" }}>
          <p style={{ fontWeight: 600 }}>⏳ Fetching GitHub profile...</p>
        </div>
      )}

      {/* Error & Retry State */}
      {error && !loading && (
        <div className="error-message" style={{ maxWidth: "560px", margin: "0 auto 28px", textAlign: "center" }}>
          <p>⚠️ {error}</p>
          <button
            type="button"
            className="secondary-button small-button"
            style={{ marginTop: "12px" }}
            onClick={() => loadProfile(debouncedUsername)}
          >
            🔄 Retry
          </button>
        </div>
      )}

      {/* Profile Card + Top Repos */}
      {!loading && !error && profile && (
        <section style={{ maxWidth: "820px", margin: "0 auto" }}>
          <div
            style={{
              background: "white",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-lg)",
              padding: "24px",
              display: "flex",
              gap: "24px",
              alignItems: "center",
              flexWrap: "wrap",
              marginBottom: "24px",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <img
              src={profile.avatar_url}
              alt={`${profile.login} avatar`}
              style={{ width: "96px", height: "96px", borderRadius: "50%", objectFit: "cover" }}
            />
            <div style={{ flex: 1, minWidth: "220px" }}>
              <h2 style={{ marginBottom: "4px" }}>{profile.name || profile.login}</h2>
              <p className="text-muted" style={{ marginBottom: "8px" }}>
                @{profile.login} {profile.location ? `• 📍 ${profile.location}` : ""}
              </p>
              {profile.bio && <p style={{ marginBottom: "12px" }}>{profile.bio}</p>}

              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", fontSize: "14px", fontWeight: 600 }}>
                <span>📦 {profile.public_repos} Repos</span>
                <span>👥 {profile.followers} Followers</span>
                <span>➡️ {profile.following} Following</span>
              </div>
            </div>

            <a
              href={profile.html_url}
              target="_blank"
              rel="noreferrer"
              className="primary-button small-button"
            >
              View on GitHub ↗
            </a>
          </div>

          <h3 style={{ marginBottom: "14px" }}>Recent Repositories</h3>
          {repos.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px" }}>
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "block",
                    background: "white",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-md)",
                    padding: "16px",
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  <strong style={{ color: "var(--color-primary)" }}>{repo.name}</strong>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", margin: "8px 0" }}>
                    {repo.description || "No description provided."}
                  </p>
                  <div style={{ fontSize: "12px", color: "var(--color-text-muted)", display: "flex", gap: "12px" }}>
                    <span>⭐ {repo.stargazers_count}</span>
                    {repo.language && <span>💻 {repo.language}</span>}
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-muted">No public repositories found.</p>
          )}
        </section>
      )}
    </main>
  );
}
