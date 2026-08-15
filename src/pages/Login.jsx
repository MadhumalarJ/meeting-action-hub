import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = (event) => {
        event.preventDefault();

        setError("");

        const cleanUsername = username.trim();
        const cleanPassword = password.trim();

        // Empty field validation
        if (cleanUsername === "" && cleanPassword === "") {
            setError("Please enter username and password.");
            return;
        }

        if (cleanUsername === "") {
            setError("Please enter username.");
            return;
        }

        if (cleanPassword === "") {
            setError("Please enter password.");
            return;
        }

        // Username should contain only letters and spaces
        const usernamePattern = /^[A-Za-z ]+$/;

        if (!usernamePattern.test(cleanUsername)) {
            setError(
                "Username should contain only letters and spaces. Numbers and special characters are not allowed."
            );
            return;
        }

        // Password validation
        if (cleanPassword.length < 4) {
            setError("Password must contain at least 4 characters.");
            return;
        }

        // Login successful
        navigate("/dashboard");
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <h1>Meeting Action Hub</h1>

                <h2>Login</h2>

                <p className="login-subtitle">
                    Login to manage your meetings and tasks
                </p>

                <form onSubmit={handleLogin}>

                    <div className="form-group">

                        <label>Username</label>

                        <input
                            type="text"
                            placeholder="Enter username"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                        />

                    </div>

                    <div className="form-group">

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                        />

                    </div>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                    >
                        Login
                    </button>

                </form>

                <button
                    className="home-button"
                    onClick={() => navigate("/")}
                >
                    Back to Home
                </button>

            </div>

        </div>
    );
}

export default Login;