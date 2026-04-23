// config/passportGithub.js
import passport from "passport";
import { Strategy as GitHubStrategy } from "passport-github2";

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: "/auth/github/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      const user = {
        providerId: profile.id,
        email: profile.emails?.[0]?.value,
        name: profile.displayName || profile.username,
      };

      return done(null, user);
    }
  )
);