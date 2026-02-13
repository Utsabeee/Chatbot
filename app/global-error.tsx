"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0c0d10", color: "#f1f2f4" }}>
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            fontFamily: '"DM Sans", system-ui, sans-serif',
          }}
        >
          <h2
            style={{
              marginBottom: "0.5rem",
              fontSize: "1.25rem",
              fontWeight: 700,
            }}
          >
            Something went wrong
          </h2>
          <p
            style={{
              marginBottom: "1.5rem",
              color: "#8b8f99",
              fontSize: "0.875rem",
              maxWidth: "24rem",
              textAlign: "center",
            }}
          >
            {error.message}
          </p>
          <button
            onClick={() => reset()}
            style={{
              padding: "0.625rem 1.25rem",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "0.875rem",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
