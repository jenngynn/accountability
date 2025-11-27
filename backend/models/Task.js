const mongoose = require('mongoose');

// Define the schema (the structure of the document)
const taskSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true, // This field is mandatory
        trim: true      // Remove whitespace from both ends
    },
    isComplete: {
        type: Boolean,
        default: false // Default value for new tasks
    }
}, {
    timestamps: true // Adds createdAt and updatedAt fields automatically
});

// Create and export the Model from the schema
const Task = mongoose.model('Task', taskSchema);

module.exports = Task;