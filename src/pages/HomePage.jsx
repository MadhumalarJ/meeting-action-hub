import React from "react";

function HomePage() {
  const goToLogin = () => {
    window.location.href = "/login";
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.logo}>Meeting Action Hub</h1>
          <p style={styles.tagline}>
            Smart Meeting and Action Item Management
          </p>
        </div>

        <button style={styles.loginButton} onClick={goToLogin}>
          Login
        </button>
      </header>

      <main>
        <section style={styles.hero}>
          <h2 style={styles.heroTitle}>
            Manage Meetings. Track Actions. Achieve Results.
          </h2>

          <p style={styles.heroText}>
            Meeting Action Hub helps you organize meetings, assign action
            items, monitor task progress and manage deadlines efficiently.
          </p>

          <button style={styles.startButton} onClick={goToLogin}>
            Get Started
          </button>
        </section>

        <section style={styles.features}>
          <h2>Key Features</h2>

          <div style={styles.featureGrid}>
            <div style={styles.card}>
              <div style={styles.icon}>📅</div>
              <h3>Meeting Management</h3>
              <p>
                Create, update, view and delete meetings with all important
                meeting details.
              </p>
            </div>

            <div style={styles.card}>
              <div style={styles.icon}>✅</div>
              <h3>Action Tracking</h3>
              <p>
                Assign tasks to team members and track their progress until
                completion.
              </p>
            </div>

            <div style={styles.card}>
              <div style={styles.icon}>📊</div>
              <h3>Dashboard</h3>
              <p>
                View meeting statistics, pending tasks and completed actions
                from one dashboard.
              </p>
            </div>

            <div style={styles.card}>
              <div style={styles.icon}>🔍</div>
              <h3>Search & Filter</h3>
              <p>
                Quickly search meetings and filter action items according to
                their status.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer style={styles.footer}>
        <p>Meeting Action Hub © 2026</p>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f4f7fb",
    fontFamily: "Arial, sans-serif",
    color: "#1f2937",
  },

  header: {
    backgroundColor: "#23408e",
    color: "white",
    padding: "20px 8%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    margin: 0,
    fontSize: "28px",
  },

  tagline: {
    margin: "6px 0 0",
    fontSize: "14px",
  },

  loginButton: {
    backgroundColor: "white",
    color: "#23408e",
    border: "none",
    padding: "10px 25px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
  },

  hero: {
    textAlign: "center",
    padding: "75px 20px",
    backgroundColor: "white",
  },

  heroTitle: {
    fontSize: "38px",
    marginBottom: "20px",
    color: "#1e3a8a",
  },

  heroText: {
    maxWidth: "750px",
    margin: "0 auto 30px",
    lineHeight: "1.7",
    color: "#555",
    fontSize: "17px",
  },

  startButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "13px 32px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
  },

  features: {
    padding: "50px 8%",
    textAlign: "center",
  },

  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px",
    marginTop: "30px",
  },

  card: {
    backgroundColor: "white",
    padding: "30px 20px",
    borderRadius: "10px",
    boxShadow: "0 3px 12px rgba(0, 0, 0, 0.08)",
  },

  icon: {
    fontSize: "38px",
    marginBottom: "10px",
  },

  footer: {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#23408e",
    color: "white",
  },
};

export default HomePage;