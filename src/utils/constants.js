// All static assets
export const LOGO = "https://i.imgur.com/urgb7u2.jpeg";
export const BG_IMG =
  "https://assets.nflxext.com/ffe/siteui/vlv3/42a0bce6-fc59-4c1c-b335-7196a59ae9ab/web_tall_panel/IN-en-20250303-TRIFECTA-perspective_8d2f60cf-007f-4f25-99b0-7c0b77f38bc1_small.jpg";

// API options using env variable
export const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.REACT_APP_TMDB_READ_ACCESS_TOKEN}`,
  },
};



export const IMG_CDN_URL = "https://image.tmdb.org/t/p/w500";

export const GEMINI_KEY = process.env.REACT_APP_GEMINI_KEY;
