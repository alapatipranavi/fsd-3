const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({ secret: 'key', resave: false, saveUninitialized: true }));

// Login form route
app.get('/', (req, res) => {
  if (req.session.user)
    res.send(`Welcome ${req.session.user}! <a href="/logout">Logout</a>`);
  else
    res.send(`<form method="POST" action="/login">
                <input name="username" placeholder="Username">
                <input name="password" type="password" placeholder="Password">
                <button type="submit">Login</button>
              </form>`);
});

// Login verification
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === '1234') {
    req.session.user = username;
    res.cookie('user', username);
    res.send('Login Successful! <a href="/">Go Home</a>');
  } else res.send('Invalid credentials!');
});

// Logout route
app.get('/logout', (req, res) => {
  res.clearCookie('user');
  req.session.destroy(() => res.send('Logged out!'));
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
