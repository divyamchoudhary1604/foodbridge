/**
 * Simple loading fallback displayed while lazy-loaded route chunks load.
 */
export default function PageLoader({ message = "Loading page..." }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "45vh",
        gap: "12px",
        color: "var(--color-text-muted)",
      }}
    >
      <div style={{ fontSize: "32px" }}>⏳</div>
      <p style={{ fontWeight: 600 }}>{message}</p>
    </div>
  );
}
