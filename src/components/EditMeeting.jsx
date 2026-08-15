import { useEffect, useState } from "react";
import meetingService from "../services/meetingService";

function EditMeeting({ meeting, onUpdated, onCancel }) {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        meetingDate: "",
        organizer: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {

        if (meeting) {
            setFormData({
                title: meeting.title || "",
                description: meeting.description || "",
                meetingDate: meeting.meetingDate || "",
                organizer: meeting.organizer || ""
            });
        }

    }, [meeting]);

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

            const updatedMeeting =
                await meetingService.updateMeeting(
                    meeting.meetingId,
                    formData
                );

            setMessage("Meeting updated successfully!");

            if (onUpdated) {
                onUpdated(updatedMeeting);
            }

        } catch (error) {

            console.error("Update error:", error);

            if (error.response?.data?.messages) {

                setError(
                    Object.values(
                        error.response.data.messages
                    ).join(" ")
                );

            } else if (error.response?.data?.message) {

                setError(error.response.data.message);

            } else {

                setError(
                    "Unable to update meeting. Please check the backend."
                );
            }

        } finally {

            setLoading(false);
        }
    };

    if (!meeting) {
        return null;
    }

    return (
        <div className="edit-meeting-container">

            <div className="edit-header">

                <h2>Edit Meeting</h2>

                <button
                    type="button"
                    className="close-button"
                    onClick={onCancel}
                >
                    X
                </button>

            </div>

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

                    <label htmlFor="edit-title">
                        Meeting Title
                    </label>

                    <input
                        type="text"
                        id="edit-title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter meeting title"
                        maxLength="100"
                    />

                </div>

                <div className="form-group">

                    <label htmlFor="edit-description">
                        Description
                    </label>

                    <textarea
                        id="edit-description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter meeting description"
                        maxLength="500"
                        rows="4"
                    />

                </div>

                <div className="form-group">

                    <label htmlFor="edit-meetingDate">
                        Meeting Date
                    </label>

                    <input
                        type="date"
                        id="edit-meetingDate"
                        name="meetingDate"
                        value={formData.meetingDate}
                        onChange={handleChange}
                    />

                </div>

                <div className="form-group">

                    <label htmlFor="edit-organizer">
                        Organizer
                    </label>

                    <input
                        type="text"
                        id="edit-organizer"
                        name="organizer"
                        value={formData.organizer}
                        onChange={handleChange}
                        placeholder="Enter organizer name"
                        maxLength="100"
                    />

                </div>

                <div className="edit-actions">

                    <button
                        type="submit"
                        className="primary-button"
                        disabled={loading}
                    >
                        {loading ? "Updating..." : "Update Meeting"}
                    </button>

                    <button
                        type="button"
                        className="secondary-button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                </div>

            </form>

        </div>
    );
}

export default EditMeeting;