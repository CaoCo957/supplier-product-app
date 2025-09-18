const bcrypt = require('bcrypt');
const User = require('../models/User');

exports.registerForm = (req, res) => {
  res.render('auth/register');
};

exports.register = async (req, res) => {
  const { username, email, password, phone } = req.body;
  const exist = await User.findOne({ $or: [{ username }, { email }] });
  if (exist) {
    return res.render('auth/register', { error: 'Username or email already taken' });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, email, phone, passwordHash });
  req.session.user = { id: user._id, username: user.username, role: user.role };
  res.redirect('/products');
};

exports.loginForm = (req, res) => {
  res.render('auth/login');
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.render('auth/login', { error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.render('auth/login', { error: 'Invalid credentials' });
  req.session.user = { id: user._id, username: user.username, role: user.role };
  res.redirect('/products');
};

exports.logout = (req, res) => {
  req.session.destroy(err => {
    res.redirect('/products');
  });
};

// Placeholder for password reset - you can extend with nodemailer
exports.forgotForm = (req, res) => {
  res.render('auth/forgot');
};

exports.forgot = async (req, res) => {
  // For course work: You can integrate nodemailer to send reset link
  res.render('auth/forgot', { info: 'If the email exists we sent instructions (demo)' });
};
