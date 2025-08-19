// src/utils/getYoutubeTrailerId.js

import { GetListByKeyword } from 'youtube-search-api';

const getYoutubeTrailerId = async (movieName) => {
  try {
    const results = await GetListByKeyword(`${movieName} official trailer`, false, 1);
    const firstResult = results.items[0];
    if (firstResult && firstResult.id) {
      return firstResult.id;
    }
  } catch (error) {
    console.error('Error fetching trailer:', error);
  }
  return null;
};

export default getYoutubeTrailerId;
