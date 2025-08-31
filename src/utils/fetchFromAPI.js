import axios from 'axios';

const BASE_URL = 'https://youtube-v31.p.rapidapi.com';

export const fetchFromAPI = async (endpoint) => {
  const options = {
    method: 'GET',
    url: `${BASE_URL}/${endpoint}`,
    params: {
      maxResults: '50'
    },
    headers: {
      'X-RapidAPI-Key': import.meta.env.VITE_RAPID_API_KEY,
      'X-RapidAPI-Host': 'youtube-v31.p.rapidapi.com'
    }
  };

  try {
    const { data } = await axios.request(options);
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};