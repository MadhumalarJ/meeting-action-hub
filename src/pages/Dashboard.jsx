import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MeetingForm from "../components/MeetingForm";
import MeetingList from "../components/MeetingList";
import EditMeeting from "../components/EditMeeting";

function Dashboard() {
    const navigate = useNavigate();

    const [refreshKey, setRefreshKey] = useState(0);
    const [selectedMeeting, setSelectedMeeting] = useState(null);

    const handleMeetingCreated = () => {
        setRefreshKey((previous) => previous + 1);
    };

    const handleEdit = (meeting) => {
        setSelectedMeeting(meeting);
    };

    const handleUpdated = () => {
        setSelectedMeeting(null);
        setRefreshKey((previous) => previous + 1);
    };

    const handleCancelEdit = () => {
        setSelectedMeeting(null);
    };

    const handleLogout = () => {
        navigate("/login");
    };

    return (
        <div className="app">

            <header className="app-header">

                <div className="header-content">
                    <h1>Meeting Action Hub</h1>

                    <p>
                        Manage meetings, tasks and action items efficiently
                    </p>
                </div>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </header>

            <main className="main-content">

                <section className="dashboard-welcome">

                    <h2>Dashboard</h2>

                    <p>
                        Welcome, Malar! Manage your meetings from here.
                    </p>

                </section>

                <section className="dashboard-section">

                    <MeetingForm
                        onMeetingCreated={handleMeetingCreated}
                    />

                    {selectedMeeting && (
                        <EditMeeting
                            meeting={selectedMeeting}
                            onUpdated={handleUpdated}
                            onCancel={handleCancelEdit}
                        />
                    )}

                </section>

                <section className="meetings-section">

                    <MeetingList
                        refreshKey={refreshKey}
                        onEdit={handleEdit}
                    />

                </section>

            </main>

            <footer className="app-footer">

                <p>
                    Meeting Action Hub © 2026
                </p>

            </footer>

        </div>
    );
}

export default Dashboard;