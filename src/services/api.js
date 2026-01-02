import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Fetch posts with pagination
export const fetchPosts = async (page = 1, limit = 15) => {
  try {
    const response = await api.get('/posts', {
      params: {
        _page: page,
        _limit: limit,
      },
    });
    
    // Get total count from headers for pagination
    const totalCount = parseInt(response.headers['x-total-count'] || '100', 10);
    
    return {
      data: response.data,
      page,
      totalPages: Math.ceil(totalCount / limit),
      hasMore: page < Math.ceil(totalCount / limit),
    };
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }
};

export const fetchPostById = async (id) => {
  try {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching post ${id}:`, error);
    throw error;
  }
};