import { Strategy as GitHubStrategy } from 'passport-github2';
import User from '../models/User.js';

console.log("GITHUB_CLIENT_ID =", process.env.GITHUB_CLIENT_ID);
console.log("GITHUB_CLIENT_SECRET =", process.env.GITHUB_CLIENT_SECRET);

export default new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  callbackURL: process.env.CALLBACK_URL
}, async (accessToken, refreshToken, profile, done) => {

  try {

    let user = await User.findOne({ githubId: profile.id });

    if (!user) {

      const email = profile.emails?.[0]?.value || `${profile.username}@github.local`;

      user = await User.create({
        githubId: profile.id,
        username: profile.username,
        email
      });
    }

    return done(null, user);

  } catch (error) {

    return done(error, null);

  }
});