// routes/authRoutes.js

import passport from "passport";
import { handleOAuthLogin } from "../controllers/oauthController.js";
import { Router } from "express";
import passport from "./config/passportGithub.js";
// import { handleOAuthLogin } from "./controllers/oauthController.js";

router.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/auth/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    handleOAuthLogin(req.user, "GOOGLE", res);
  }
);


router.get(
  "/auth/github",
  passport.authenticate("github", { scope: ["user:email"] })
);

router.get(
  "/auth/github/callback",
  passport.authenticate("github", { session: false }),
  (req, res) => {
    handleOAuthLogin(req.user, "GITHUB", res);
  }
);

