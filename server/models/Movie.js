const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    genre: { type: [String], required: true },
    rating: { type: Number, default: 0 },
    poster: { type: String, required: true },
    backdrop: { type: String },
    year: { type: Number, required: true },
    director: { type: String },
    cast: { type: [String] },
    duration: { type: String },
    trailerUrl: { type: String },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Movie', movieSchema);
