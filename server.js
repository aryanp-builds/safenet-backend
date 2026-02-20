require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

// Socket.io
const { Server } = require('socket.io');
const io = new Server(server, { cors: { origin: '*' } });
io.on('connection', (socket) => {
  console.log('📱 Flutter app connected:', socket.id);
});
global.io = io;

// Routes
app.get('/', (req, res) => res.json({ status: 'SafeNet Backend Running ✅' }));

// Start MQTT handler (will use Supabase)
require('./mqttHandler');

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));