const mongoose = require('mongoose');

const apologySchema = new mongoose.Schema({
    whatDidYouDoWrong: {
        type: String,
        required: true,
        trim: true
    },
    howDidItAffectOthers: {
        type: String,
        required: true,
        trim: true
    },
    additionalThoughts: {
        type: String,
        trim: true
    }
}, {
    timestamps: true // Adds createdAt and updatedAt fields automatically
});

const Apology = mongoose.model('Apology', apologySchema);

module.exports = Apology;
