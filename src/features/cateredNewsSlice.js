import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// The Guardian API - Free and works in browsers!
const GUARDIAN_API_KEY = 'test'; // 'test' is a free demo key that works

// Map our categories to Guardian sections
const categoryMap = {
    'general': 'world',
    'business': 'business',
    'entertainment': 'culture',
    'health': 'society',
    'science': 'science',
    'sports': 'sport',
    'technology': 'technology'
};

const initialStateValue = {
    news: {},
    loading: 'idle',
    error: null,
};

const fetchCateredNews = createAsyncThunk('news/fetchCateredNews', async (searchString) => {
    try {
        const category = searchString.toLowerCase();
        const guardianSection = categoryMap[category] || category;
        
        const response = await axios.get(
            `https://content.guardianapis.com/search?api-key=${GUARDIAN_API_KEY}&section=${guardianSection}&show-fields=thumbnail,trailText,byline&page-size=50`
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
        return { [searchString]: articles.slice(0, 60) };
    } catch (error) {
        // Fallback to cached API on error
        const category = searchString.toLowerCase();
        const fallback = await axios.get(`https://saurav.tech/NewsAPI/top-headlines/category/${category}/in.json`);
        return { [searchString]: fallback.data.articles.slice(0, 60) };
    }
});

const cateredNewsSlice = createSlice({
    name: 'cateredNews',
    initialState: initialStateValue,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(fetchCateredNews.pending, (state) => {
            state.loading = 'loading';
        })
        .addCase(fetchCateredNews.fulfilled, (state, action) => {
            state.loading = 'succeeded';
            state.news = { ...state.news, ...action.payload};
        })
        .addCase(fetchCateredNews.rejected, (state, action) => {
            state.loading = 'failed';
            state.error = action.error.message;
        });
    },
});

export default cateredNewsSlice.reducer;

export { fetchCateredNews };
