import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// The Guardian API - Free and works in browsers!
const GUARDIAN_API_KEY = 'test'; // 'test' is a free demo key that works

const initialStateValue = {
    news: [],
    loading: 'idle',
    error: null,
};

const fetchNews = createAsyncThunk('news/fetchNews', async () => {
    try {
        const response = await axios.get(
            `https://content.guardianapis.com/search?api-key=${GUARDIAN_API_KEY}&show-fields=thumbnail,trailText,byline&page-size=50`
        );
        // Map Guardian response to match expected format
        const articles = response.data.response.results.map(article => ({
            title: article.webTitle,
            description: article.fields?.trailText || '',
            url: article.webUrl,
            urlToImage: article.fields?.thumbnail || 'https://via.placeholder.com/400x200?text=News',
            publishedAt: article.webPublicationDate,
            source: { name: 'The Guardian' },
            author: article.fields?.byline || 'The Guardian'
        }));
        return articles;
    } catch (error) {
        // Fallback to cached API on error
        const fallback = await axios.get(`https://saurav.tech/NewsAPI/everything/cnn.json`);
        return fallback.data.articles.reverse();
    }
});

const newsSlice = createSlice({
    name: 'news',
    initialState: initialStateValue,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(fetchNews.pending, (state) => {
            state.loading = 'loading';
        })
        .addCase(fetchNews.fulfilled, (state, action) => {
            state.loading = 'succeeded';
            state.news = action.payload;
        })
        .addCase(fetchNews.rejected, (state, action) => {
            state.loading = 'failed';
            state.error = action.error.message;
        });
    },
});

export default newsSlice.reducer;

export { fetchNews };
