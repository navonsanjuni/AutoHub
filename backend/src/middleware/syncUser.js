import User from "../models/User.js";
import fetch from "node-fetch";

export async function syncUser(req, res, next) {
  try {
    if (req.auth && req.auth.sub) {
      const accessToken = req.headers.authorization?.split(" ")[1];
      const userInfoRes = await fetch("https://dev-cqspxi77o88ut6a8.us.auth0.com/userinfo", {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      const userInfo = await userInfoRes.json();
      const { sub, email, name, nickname } = userInfo;
      if (!email) {
        console.error("syncUser: Auth0 userinfo missing email. Cannot create user.");
        return res.status(400).json({ error: "Auth0 userinfo missing email. Please check your Auth0 configuration." });
      }
      let user = await User.findOne({ auth0Id: sub });
      if (!user) {
        user = new User({
          auth0Id: sub,
          email: email,
          username: nickname || name || email,
          role: "user"
        });
        await user.save();
      }
      req.dbUser = user;
    }
    next();
  } catch (err) {
    console.error("syncUser error:", err);
    res.status(500).json({ error: "Internal server error in syncUser" });
  }
}