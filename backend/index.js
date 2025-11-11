const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors({
  origin: true,
  credentials: true
}));

const ADMIN_USER = process.env.ADMIN_USER || 'monster';
const ADMIN_PASS = process.env.ADMIN_PASS || 'monster@5656';
const JWT_SECRET = process.env.JWT_SECRET || 'change_me_super_secret';
const PORT = process.env.PORT || 4000;

// Simple health
app.get('/', (req, res) => res.json({ ok: true, service: 'bots-backend' }));

// Auth route - returns JWT for admin (mock)
app.post('/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = jwt.sign({ sub: username, role: 'admin' }, JWT_SECRET, { expiresIn: '1h' });
    return res.json({ access_token: token });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
});

// Start server + Socket.IO
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: true }
});

io.use((socket, next) => {
  try {
    const token = socket.handshake.auth?.token || (socket.handshake.headers?.authorization && socket.handshake.headers.authorization.split(' ')[1]);
    if (!token) return next(new Error('unauthorized - token missing'));
    const payload = jwt.verify(token, JWT_SECRET);
    socket.data.user = payload;
    return next();
  } catch (err) {
    return next(new Error('unauthorized - invalid token'));
  }
});

io.on('connection', (socket) => {
  console.log('socket connected', socket.id, socket.data.user);
  socket.emit('log', `[${new Date().toLocaleTimeString()}] Admin connected to live logs`);
  const interval = setInterval(() => {
    const cpu = Math.floor(Math.random()*60);
    socket.emit('log', `[${new Date().toLocaleTimeString()}] Demo log - cpu=${cpu}%`);
  }, 3000);
  socket.on('cmd', (data) => {
    socket.emit('log', `[${new Date().toLocaleTimeString()}] ADMIN CMD: ${data}`);
  });
  socket.on('disconnect', () => clearInterval(interval));
});

server.listen(PORT, () => {
  console.log('Backend + Socket.IO running on port', PORT);
});
