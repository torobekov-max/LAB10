const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.sendOTP = async (req, res) => {
    const { email } = req.body;
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    const expires = Date.now() + 300000;

    await User.findOneAndUpdate({ email }, { otp: { code, expires } }, { upsert: true });
    console.log(`[OTP] Код для ${email}: ${code}`);
    res.json({ message: "Код отправлен (смотри консоль)" });
};

exports.verifyOTP = async (req, res) => {
    const { email, code } = req.body;
    const user = await User.findOne({ email });

    if (!user || user.otp.code !== code || Date.now() > user.otp.expires) {
        return res.status(400).json({ message: "Неверный код" });
    }

    user.isActivated = true;
    await user.save();

    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
};