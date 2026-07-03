import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String
  },
  role: {
    type: String,
    default: 'user'
  },
  githubId: {
    type: String
  }
}, { timestamps: true });

export default mongoose.model('User', userSchema);