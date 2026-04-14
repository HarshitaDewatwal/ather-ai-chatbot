const Chat = require("../models/Chat");
const axios = require("axios");

exports.sendMessage = async (req, res) => {

  const { message } = req.body;

  try {

    const aiResponse = await axios.get(
      `${process.env.AI_API_URL}?message=${message}&botname=AtherAI&ownername=Harshita`
    );

    const response = aiResponse.data.message;

    const chat = await Chat.create({
      userId: req.user.id,
      message,
      response
    });

    res.json({
      message,
      response
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};