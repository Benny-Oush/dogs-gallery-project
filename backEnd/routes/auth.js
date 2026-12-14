const express = require("express");
const { login, signup, changePassword } = require("../controllers/auth.js");

const router = new express.Router();

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res
        .status(400)
        .json({ success: false, error: "Missing username or password" });
    }
    const result = await login(username, password);
    if (!result.correct) {
      return res
        .status(400)
        .json({ success: false, error: "Bad username or password" });
    }
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Internal error" });
  }
});

router.post("/signup", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res
        .status(400)
        .json({ success: false, error: "Missing username or password" });
    }
    const user = await signup(username, password);
    res.status(200).json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Internal error" });
  }
});

router.patch("/password", async (req, res) => {
  try {
    console.log(`BODY:`, req.body)
    const { username, oldPassword, newPassword } = req.body || {};
    if (!username || !oldPassword || !newPassword) {
      return res
        .status(400)
        .json({ success: false, error: "Missing one or more parameters" });
    }
    const result = await changePassword(username, oldPassword, newPassword);
    if (!result.correct) {
      return res
        .status(400)
        .json({ success: false, error: "Bad username or password" });
    }
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Internal error" });
  }
});

module.exports = router;
