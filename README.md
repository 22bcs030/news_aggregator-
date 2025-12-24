# Briefs Now - News Aggregator App

![Briefs Now Screenshot](./public/assets/desktop-siteshot.png)

A modern news aggregator application built with React that fetches and displays curated news articles from [NewsAPI.org](https://newsapi.org/). Stay informed with the latest headlines across multiple categories.

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup](#setup)
- [Usage](#usage)

## About

Briefs Now is a full-featured news aggregator that allows users to browse news articles across various categories, bookmark their favorite articles, and manage their reading list. The app features user authentication powered by Firebase.

## Features

### News Categories
Browse news across multiple categories:
- 📰 All News
- 💻 Technology
- 📈 Business
- ⚽ Sports
- 🎬 Entertainment
- 🔬 Science
- 🏥 Health

### User Authentication
- Sign up with email and password
- Sign in to your account
- Update profile information
- Secure authentication via Firebase

### Bookmarks
- Save articles to read later
- View all bookmarked articles in your account
- Remove bookmarks when done

### Modern UI
- Clean, dark-themed interface
- Responsive design
- Easy navigation between categories

## Tech Stack

- **Frontend**: React 18, React Router DOM
- **State Management**: Redux Toolkit, React-Redux, Context API
- **Styling**: SCSS, Material-UI, Emotion
- **Backend/Auth**: Firebase (Authentication & Firestore)
- **HTTP Client**: Axios
- **Icons**: FontAwesome, MUI Icons
- **Notifications**: React Hot Toast

## Project Structure

```
src/
├── app/              # Redux store configuration
├── components/       # Reusable UI components
│   ├── button/
│   ├── footer/
│   ├── form-input/
│   ├── navbar/
│   ├── news-box/
│   └── news-box-account-page/
├── context/          # React Context providers
├── features/         # Redux slices
├── lib/
│   ├── config/       # Firebase configuration
│   └── utils/        # Utility functions
├── pages/            # Page components
│   ├── account/
│   ├── article/
│   ├── bookmarked-articles/
│   ├── general-news-page/
│   ├── home/
│   ├── signin/
│   ├── signup/
│   ├── topic-based-news/
│   └── update-profile/
├── routes/           # Route components
└── style/            # Global styles
```

## Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Firebase account (for authentication)
- NewsAPI key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/22bcs030/news_aggregator-.git
   ```

2. Navigate to the project directory:
   ```bash
   cd news_aggregator-
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory and add your API keys:
   ```env
   REACT_APP_NEWS_API_KEY=your_newsapi_key
   REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id
   ```

5. Start the development server:
   ```bash
   npm start
   ```

## Usage

Once the development server is running, open your browser and navigate to:

```
http://localhost:3000
```

- Browse news articles on the home page
- Click on category tabs to filter news
- Sign up or sign in to bookmark articles
- Access your bookmarks from the account page

## License

This project is private and for educational purposes.

---

© Amit 2025
