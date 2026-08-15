import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-page">

            <header className="app-header">
                <div className="header-content">
                    <h1>Meeting Action Hub</h1>
                    <p>
                        Manage meetings, tasks and action items efficiently
                    </p>
                </div>
            </header>

            <main className="home-content">

                <div className="home-card">

                    <h2>Welcome to Meeting Action Hub</h2>

                    <p>
                        Organize your meetings, manage action items,
                        assign responsibilities and track important tasks
                        in one place.
                    </p>

                    <div className="home-features">

                        <div className="feature-card">
                            <h3>📅 Manage Meetings</h3>
                            <p>
                                Create, update and delete meetings easily.
                            </p>
                        </div>

                        <div className="feature-card">
                            <h3>📋 Track Tasks</h3>
                            <p>
                                Monitor meeting tasks and responsibilities.
                            </p>
                        </div>

                        <div className="feature-card">
                            <h3>📊 Dashboard</h3>
                            <p>
                                View and manage all your meetings from one dashboard.
                            </p>
                        </div>

                    </div>

                    <button
                        className="login-button"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>

                </div>

            </main>

            <footer className="app-footer">
                <p>Meeting Action Hub © 2026</p>
            </footer>

        </div>
    );
}

export default Home;