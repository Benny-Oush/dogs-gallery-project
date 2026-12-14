const express = require('express');
const {login, signup, changePassword} = require('../controllers/authentication.js');

const router = new express.Router();

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res
        .status(400)
        .json({ success: false, error: 'Missing username or password' });
    }
    const user = await login(username, password);
    if (!user) {
      return res
        .status(401)
        .json({ success: false, error: 'Wrong username or password' });
    }
    res.status(200).json({ success: true, user });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, error: 'Internal error' });
  }
});

router.post('/signup', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res
        .status(400)
        .json({ success: false, error: 'Missing username or password' });
    }
    const user = await signup(username, password);
    res.status(201).json({ success: true, user });
  } catch (e) {
    if (e.code === 11000) {
      return res
        .status(409)
        .json({ success: false, error: 'Username already taken' });
    }
    if (e.name === 'ValidationError') {
      return res.status(400).json({ success: false, error: e.message });
    }
    console.error(e);
    res.status(500).json({ success: false, error: 'Internal error' });
  }
});

router.patch('/password', async (req, res) => {
  try {
    const { username, old_password, new_password } = req.body;
    if (!username || !old_password || !new_password) {
      return res
        .status(400)
        .json({ success: false, error: 'Missing parameters' });
    }
    const result = await changePassword(username, old_password, new_password);
    if (!result) {
      return res
        .status(401)
        .json({ success: false, error: 'Current password is wrong' });
    }
    res.status(200).json({ success: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, error: 'Internal error' });
  }
});

module.exports = router;