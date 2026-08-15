import { useState } from "react";
import meetingService from "../services/meetingService";

function MeetingForm({ onMeetingCreated }) {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        meetingDate: "",
        organizer: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setMessage("");
        setError("");

        if (
            !formData.title ||
            !formData.description ||
            !formData.meetingDate ||
            !formData.organizer
        ) {
            setError("Please fill in all fields.");
            return;
        }

        try {
            setLoading(true);

            const createdMeeting =
                await meetingService.createMeeting(formData);

            setMessage("Meeting created successfully!");

            setFormData({
                title: "",
                description: "",
                meetingDate: "",
                organizer: ""
            });

            if (onMeetingCreated) {
                onMeetingCreated(createdMeeting);
            }

        } catch (error) {

            if (error.response?.data?.messages) {
                setError(
                    Object.values(error.response.data.messages).join(" ")
                );
            } else if (error.response?.data?.message) {
                setError(error.response.data.message);
            } else {
                setError(
                    "Unable to create meeting. Please check the backend."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="meeting-form-container">

            <h2>Create New Meeting</h2>

            {message && (
                <div className="success-message">
                    {message}
                </div>
            )}

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label htmlFor="title">
                        Meeting Title
                    </label>

                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter meeting title"
                        maxLength="100"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">
                        Description
                    </label>

                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter meeting description"
                        maxLength="500"
                        rows="4"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="meetingDate">
                        Meeting Date
                    </label>

                    <input
                        type="date"
                        id="meetingDate"
                        name="meetingDate"
                        value={formData.meetingDate}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="organizer">
                        Organizer
                    </label>

                    <input
                        type="text"
                        id="organizer"
                        name="organizer"
                        value={formData.organizer}
                        onChange={handleChange}
                        placeholder="Enter organizer name"
                        maxLength="100"
                    />
                </div>

                <button
                    type="submit"
                    className="primary-button"
                    disabled={loading}
                >
                    {loading ? "Creating..." : "Create Meeting"}
                </button>

            </form>

        </div>
    );
}

export default MeetingForm;