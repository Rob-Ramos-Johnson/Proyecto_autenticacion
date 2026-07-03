import bcrypt from 'bcrypt';
import passport from 'passport';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: 'All fields are required'
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: 'User already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({
      message: 'Server error'
    });
  }
};

export const login = (req, res, next) => {
 passport.authenticate('local', (err, user, info) => {

    if (err) {
      return res.status(500).json({
        message: 'Authentication error'
      });
    }

    if (!user) {
  return res.status(401).json({
    message: info?.message || 'Invalid credentials'
  });
}

    const token = generateToken(user);

    res.cookie('authToken', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production'
    });

    return res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });

  })(req, res, next);
};

export const logout = (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('authToken');

    return res.json({
      message: 'Logged out successfully'
    });
  });
};

export const sessionInfo = (req, res) => {
  res.json({
    session: req.session,
    user: req.user || null
  });
};