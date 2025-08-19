import axios from "axios";

const gemini = async (query) => {
  try {
    const response = await axios.post("http://localhost:5000/api/gemini", { query });
    return response.data.movies; // Extract movie list from response
  } catch (error) {
    console.error("Error fetching movie recommendations:", error);
    return [];
  }
};

export default gemini;
