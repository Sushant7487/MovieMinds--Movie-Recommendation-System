import { GetListByKeyword } from 'youtube-search-api';

const getYoutubeTrailerId = async (movieName) => {
  try {
    const results = await GetListByKeyword(`${movieName} official trailer`, false, 1);
    return results.items[0]?.id;
  } catch (error) {
    console.error('Error fetching trailer:', error);
    return null;
  }
};

export default getYoutubeTrailerId;
