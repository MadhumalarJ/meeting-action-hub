import axios from "axios";

const API_URL = "http://localhost:8081/api/meetings";

const meetingService = {

    getMeetings: async () => {
        const response = await axios.get(API_URL);
        return response.data;
    },

    createMeeting: async (meeting) => {
        const response = await axios.post(API_URL, meeting);
        return response.data;
    },

    updateMeeting: async (meetingId, meeting) => {
        const response = await axios.put(
            `${API_URL}/${meetingId}`,
            meeting
        );
        return response.data;
    },

    deleteMeeting: async (meetingId) => {
        const response = await axios.delete(
            `${API_URL}/${meetingId}`
        );
        return response.data;
    },

    searchMeetings: async (title) => {
        const response = await axios.get(
            `${API_URL}/search?title=${encodeURIComponent(title)}`
        );
        return response.data;
    },

    getMeetingsPage: async (page = 0, size = 5, sortBy = "meetingId", direction = "asc") => {
        const response = await axios.get(
            `${API_URL}/page?page=${page}&size=${size}&sortBy=${sortBy}&direction=${direction}`
        );
        return response.data;
    }
};

export default meetingService;