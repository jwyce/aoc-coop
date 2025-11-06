export interface FetchInputOptions {
  year: number;
  day: number;
  cookie: string;
  userAgent: string;
}

export const fetchInput = async (options: FetchInputOptions): Promise<string> => {
  const { year, day, cookie, userAgent } = options;
  const url = `https://adventofcode.com/${year}/day/${day}/input`;

  try {
    const response = await fetch(url, {
      headers: {
        Cookie: cookie,
        'User-Agent': userAgent,
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Problem not available yet: ${year} day ${day}`);
      }
      if (response.status === 400) {
        throw new Error('Invalid session cookie. Please check AOC_COOKIE environment variable.');
      }
      throw new Error(`Failed to fetch input: ${response.status} ${response.statusText}`);
    }

    return await response.text();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error(`Unknown error fetching input: ${error}`);
  }
};
