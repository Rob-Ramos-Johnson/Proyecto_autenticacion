import passport from 'passport';
import localStrategy from '../strategies/local.strategy.js';
import githubStrategy from '../strategies/github.strategy.js';
import User from '../models/User.js';

passport.use(localStrategy);
passport.use(githubStrategy);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});