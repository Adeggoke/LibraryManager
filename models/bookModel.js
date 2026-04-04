const mongoose = require('mongoose');

const booksSchema = new mongoose.Schema({
    name: {type: String, required: true},
    bio: String,
    dob: String,
},
    {timestamps: true});

