const Message = require('../models/Message');

exports.sendMessage = async (req, res) => {
    try {
        const { to, text } = req.body;
        const newMessage = new Message({ from: req.user.email, to, text });
        await newMessage.save();
        res.status(201).json(newMessage);
    } catch (e) {
        res.status(500).json({ message: "Ошибка при отправке" });
    }
};

exports.getChat = async (req, res) => {
    try {
        const chat = await Message.find({
            $or: [{ from: req.user.email }, { to: req.user.email }]
        }).sort({ timestamp: 1 });
        res.json(chat);
    } catch (e) {
        res.status(500).json({ message: "Ошибка при получении чата" });
    }
};