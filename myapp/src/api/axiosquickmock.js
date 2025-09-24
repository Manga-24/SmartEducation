import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';

// This creates a mock adapter instance for axios
const mock = new MockAdapter(axios);

// Mock the summarization endpoint
mock.onPost('http://localhost:5000/api/summarize').reply(200, {
  summary: 'This is a concise, mock summary of your text. The frontend is working correctly, but this response is from a simulated backend.'
});

console.log("Mock API is enabled.");