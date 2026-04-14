const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  message: {
    type: String
  },

  response: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model("Chat", chatSchema);