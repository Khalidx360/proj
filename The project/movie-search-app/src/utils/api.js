const API_KEY = 'f3120cba';

export const searchMovies = async (query) => {
  try {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`);
    return await res.json();
  } catch (error) {
    console.error("Error fetching movies:", error);
    return null;
  }
};
