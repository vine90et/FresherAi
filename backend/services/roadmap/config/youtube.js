import dotenv from "dotenv";
dotenv.config();

import axios from "axios";

const BASE_URL = "https://www.googleapis.com/youtube/v3/search";

const searchVideo = async (topic) => {
    try {
        let query = `Chai aur Code ${topic} tutorial`;

        let { data } = await axios.get(BASE_URL, {
            params: {
                key: process.env.YOUTUBE_API_KEY,
                part: "snippet",
                q: query,
                maxResults: 5,
                type: "video",
            },
        });

        // Search for Virtual Code channel first
        if (data.items.length > 0) {
            const video = data.items.find((item) =>
                item.snippet.channelTitle.toLowerCase().includes("virtual code")
            );

            if (video) {
                return {
                    title: video.snippet.title,
                    channel: video.snippet.channelTitle,
                    url: `https://www.youtube.com/watch?v=${video.id.videoId}`,
                };
            }
        }

        // Fallback search
        query = `${topic} Tutorial`;

        const response = await axios.get(BASE_URL, {
            params: {
                key: process.env.YOUTUBE_API_KEY,
                part: "snippet",
                q: query,
                maxResults: 1,
                type: "video",
            },
        });

        if (response.data.items.length > 0) {
            const video = response.data.items[0];

            return {
                title: video.snippet.title,
                channel: video.snippet.channelTitle,
                url: `https://www.youtube.com/watch?v=${video.id.videoId}`,
            };
        }

        return null;

    } catch (error) {
        console.error("YouTube search error:", error.response?.data || error.message);
        return null;
    }
};

export default searchVideo;