const fallbackApiUrl = 'http://127.0.0.1:8000/api/v1';

export const env = {
  API_URL: process.env.EXPO_PUBLIC_API_URL ?? fallbackApiUrl,
};

if (!process.env.EXPO_PUBLIC_API_URL) {
  console.warn(`EXPO_PUBLIC_API_URL is missing. Using fallback ${fallbackApiUrl}`);
}
