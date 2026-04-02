const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema({

    title: {type: String, required: true},

    isbn: {type: String, unique: true},

    authors: [{type: mongoose.Schema.Types.ObjectId}],

    status: {type: String,
        enum: ["IN", "OUT"],
        default: "IN"
    },

    borrowedBy: {type: mongoose.Schema.Types.ObjectId, ref: "student"},

    issuedBy: {type: mongoose.Schema.Types.ObjectId, ref: "attendant"},
    
    retrunDate: {type: Date, default: null}


},
    {timestamps: true});

