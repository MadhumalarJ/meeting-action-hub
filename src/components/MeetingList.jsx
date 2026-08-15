import { useEffect, useState } from "react";
import meetingService from "../services/meetingService";

function MeetingList({ refreshKey, onEdit }) {

    const [meetings, setMeetings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchTitle, setSearchTitle] = useState("");

    const [page, setPage] = useState(0);
    const [size, setSize] = useState(5);

    const [sortBy, setSortBy] = useState("meetingId");
    const [direction, setDirection] = useState("asc");

    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    useEffect(() => {
        loadMeetings();
    }, [refreshKey, page, size, sortBy, direction]);

    const loadMeetings = async () => {

        try {
            setLoading(true);
            setError("");

            const data = await meetingService.getMeetingsPage(
                page,
                size,
                sortBy,
                direction
            );

            setMeetings(data.content || []);
            setTotalPages(data.totalPages || 0);
            setTotalElements(data.totalElements || 0);

        } catch (error) {

            console.error("Error loading meetings:", error);

            setError(
                "Unable to load meetings. Make sure the Spring Boot backend is running."
            );

        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async () => {

        if (!searchTitle.trim()) {
            setPage(0);
            loadMeetings();
            return;
        }

        try {

            setLoading(true);
            setError("");

            const data =
                await meetingService.searchMeetings(searchTitle);

            setMeetings(data || []);
            setTotalPages(1);
            setTotalElements(data?.length || 0);

        } catch (error) {

            console.error("Search error:", error);

            setError("Unable to search meetings.");

        } finally {
            setLoading(false);
        }
    };

    const handleClearSearch = () => {

        setSearchTitle("");
        setPage(0);

        setTimeout(() => {
            loadMeetings();
        }, 0);
    };

    const handleDelete = async (meetingId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this meeting?"
        );

        if (!confirmed) {
            return;
        }

        try {

            await meetingService.deleteMeeting(meetingId);

            alert("Meeting deleted successfully.");

            loadMeetings();

        } catch (error) {

            console.error("Delete error:", error);

            setError("Unable to delete the meeting.");

        }
    };

    const handlePrevious = () => {

        if (page > 0) {
            setPage(page - 1);
        }
    };

    const handleNext = () => {

        if (page < totalPages - 1) {
            setPage(page + 1);
        }
    };

    const handleSortChange = (event) => {

        setSortBy(event.target.value);
        setPage(0);
    };

    const handleDirectionChange = (event) => {

        setDirection(event.target.value);
        setPage(0);
    };

    const handleSizeChange = (event) => {

        setSize(Number(event.target.value));
        setPage(0);
    };

    return (
        <div className="meeting-list-container">

            <div className="list-header">

                <div>
                    <h2>Meeting List</h2>

                    <p className="meeting-count">
                        Total Meetings: {totalElements}
                    </p>
                </div>

                <button
                    className="refresh-button"
                    onClick={loadMeetings}
                >
                    Refresh
                </button>

            </div>

            {/* SEARCH */}

            <div className="search-section">

                <input
                    type="text"
                    value={searchTitle}
                    onChange={(event) =>
                        setSearchTitle(event.target.value)
                    }
                    placeholder="Search meeting by title"
                />

                <button
                    className="search-button"
                    onClick={handleSearch}
                >
                    Search
                </button>

                <button
                    className="clear-button"
                    onClick={handleClearSearch}
                >
                    Clear
                </button>

            </div>

            {/* SORTING */}

            <div className="filter-section">

                <div>

                    <label>
                        Sort By:
                    </label>

                    <select
                        value={sortBy}
                        onChange={handleSortChange}
                    >
                        <option value="meetingId">
                            Meeting ID
                        </option>

                        <option value="title">
                            Title
                        </option>

                        <option value="meetingDate">
                            Meeting Date
                        </option>

                        <option value="organizer">
                            Organizer
                        </option>

                    </select>

                </div>

                <div>

                    <label>
                        Direction:
                    </label>

                    <select
                        value={direction}
                        onChange={handleDirectionChange}
                    >
                        <option value="asc">
                            Ascending
                        </option>

                        <option value="desc">
                            Descending
                        </option>

                    </select>

                </div>

                <div>

                    <label>
                        Page Size:
                    </label>

                    <select
                        value={size}
                        onChange={handleSizeChange}
                    >
                        <option value="5">
                            5
                        </option>

                        <option value="10">
                            10
                        </option>

                        <option value="20">
                            20
                        </option>

                    </select>

                </div>

            </div>

            {/* ERROR */}

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {/* LOADING */}

            {loading && (
                <div className="loading-message">
                    Loading meetings...
                </div>
            )}

            {/* MEETING TABLE */}

            {!loading && meetings.length > 0 && (

                <div className="table-container">

                    <table>

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Title</th>

                                <th>Description</th>

                                <th>Date</th>

                                <th>Organizer</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {meetings.map((meeting) => (

                                <tr key={meeting.meetingId}>

                                    <td>
                                        {meeting.meetingId}
                                    </td>

                                    <td>
                                        {meeting.title}
                                    </td>

                                    <td>
                                        {meeting.description}
                                    </td>

                                    <td>
                                        {meeting.meetingDate}
                                    </td>

                                    <td>
                                        {meeting.organizer}
                                    </td>

                                    <td>

                                        <button
                                            className="edit-button"
                                            onClick={() =>
                                                onEdit(meeting)
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() =>
                                                handleDelete(
                                                    meeting.meetingId
                                                )
                                            }
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

            {/* NO DATA */}

            {!loading && meetings.length === 0 && !error && (

                <div className="no-data-message">

                    No meetings found.

                </div>

            )}

            {/* PAGINATION */}

            {!searchTitle && totalPages > 0 && (

                <div className="pagination-section">

                    <button
                        className="pagination-button"
                        onClick={handlePrevious}
                        disabled={page === 0}
                    >
                        Previous
                    </button>

                    <span>
                        Page {page + 1} of {totalPages}
                    </span>

                    <button
                        className="pagination-button"
                        onClick={handleNext}
                        disabled={page >= totalPages - 1}
                    >
                        Next
                    </button>

                </div>

            )}

        </div>
    );
}

export default MeetingList;