import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        background: "#0c0d10",
        color: "#f1f2f4",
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
        Page not found
      </h2>
      <p
        style={{
          marginBottom: "1.5rem",
          color: "#8b8f99",
          fontSize: "0.875rem",
        }}
      >
        This page could not be found.
      </p>
      <Link
        href="/"
        style={{
          padding: "0.625rem 1.25rem",
          background: "#2563eb",
          color: "#fff",
          borderRadius: "8px",
          fontWeight: 600,
          fontSize: "0.875rem",
          textDecoration: "none",
        }}
      >
        Back to chat
      </Link>
    </div>
  );
}
