const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    isActivated: { type: Boolean, default: false },
    otp: { code: String, expires: Date }
});
module.exports = mongoose.model('User', userSchema);