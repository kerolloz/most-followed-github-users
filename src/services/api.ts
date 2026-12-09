import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

axios.defaults.baseURL = API_BASE_URL;
axios.defaults.timeout = 15000;

export interface IUser {
  name: string;
  login: string;
  bio: string;
  followers: { totalCount: number };
}

export default {
  getMostFollowedUsers: async (country: string) => {
    try {
      const response = await axios.get<IUser[]>("/most_followed_users", {
        params: { country },
      });
      // The API pads its list with placeholder entries that have no login.
      return response.data.filter((u) => u.login);
    } catch (error) {
      console.error(error);
      const reason = axios.isAxiosError(error)
        ? error.response?.data?.message || error.message
        : error instanceof Error
          ? error.message
          : String(error);
      throw new Error(
        `Error retrieving most followed users for country ${country}: ${reason}`
      );
    }
  },
};
