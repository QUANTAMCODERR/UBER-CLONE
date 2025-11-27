const mongoose = require('mongoose');

const blacklistTokenSchema = new mongoose.Schema({
	token: { type: String, required: true, unique: true },
	createdAt: { type: Date, default: Date.now }
});

blacklistTokenSchema.index({ createdAt: 1 }, { expireAfterSeconds: 86400 });

module.exports = mongoose.model('BlacklistToken', blacklistTokenSchema);
