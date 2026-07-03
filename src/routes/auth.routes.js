import express from 'express';
import passport from 'passport';

import {
  register,
  login,
  logout,
  sessionInfo
} from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

router.get('/github',
  passport.authenticate('github', { scope: ['user:email'] })
);

router.get('/github/callback',
  passport.authenticate('github', {
    failureRedirect: '/login'
  }),
  (req, res) => {
    res.json({
      message: 'GitHub login successful'
    });
  }
);

router.get('/session', sessionInfo);

router.post('/logout', logout);

export default router;