import React from "react";

/**
 * ErrorBoundary – catches unexpected runtime errors in child components
 * so the entire React app doesn't crash with a blank screen.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || "Something went wrong.",
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: "" });
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="container page-wrapper" style={{ textAlign: "center", padding: "64px 20px" }}>
          <div className="form-card" style={{ maxWidth: "520px", margin: "0 auto" }}>
            <h2>⚠️ Something went wrong</h2>
            <p className="text-muted" style={{ margin: "12px 0 20px" }}>
              {this.state.errorMessage}
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button
                type="button"
                className="primary-button small-button"
                onClick={this.handleReset}
              >
                Try Again
              </button>
              <a href="/" className="secondary-button small-button">
                Go Home
              </a>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
