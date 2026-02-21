const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/moves_db';
mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));

// Health Check
app.get('/', (req, res) => {
    res.send('🎬 MOVES API is running...');
});

// Mock Movie Data for initial testing
const MOCK_MOVIES = [
    { id: 1, title: "Inception", rating: 8.8, genre: "Sci-Fi", poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1000", description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O." },
    { id: 2, title: "Interstellar", rating: 8.7, genre: "Sci-Fi", poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1000", description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival." },
    { id: 3, title: "The Matrix", rating: 8.7, genre: "Action", poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1000", description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers." },
];

// API Routes
app.get('/api/movies', (req, res) => {
    res.json(MOCK_MOVIES);
});

app.get('/api/movies/:id', (req, res) => {
    const movie = MOCK_MOVIES.find(m => m.id === parseInt(req.params.id));
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.json(movie);
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
