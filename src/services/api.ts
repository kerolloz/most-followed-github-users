const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const TIMEOUT_MS = 15000;

export interface IUser {
  name: string;
  login: string;
  bio: string;
  followers: { totalCount: number };
}

async function failureReason(response: Response) {
  try {
    const body = await response.json();
    if (body?.message) return String(body.message);
  } catch {
    // Not JSON: fall back to the status line.
  }
  return `${response.status} ${response.statusText}`.trim();
}

export default {
  getMostFollowedUsers: async (country: string): Promise<IUser[]> => {
    const url = new URL("most_followed_users", API_BASE_URL);
    url.searchParams.set("country", country);
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (!response.ok) throw new Error(await failureReason(response));
      const users: IUser[] = await response.json();
      // The API pads its list with placeholder entries that have no login.
      return users.filter((u) => u.login);
    } catch (error) {
      console.error(error);
      const reason =
        error instanceof DOMException && error.name === "TimeoutError"
          ? "the request timed out"
          : error instanceof Error
            ? error.message
            : String(error);
      throw new Error(`Error retrieving most followed users for country ${country}: ${reason}`);
    }
  },
};
