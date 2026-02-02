const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public')); // ملفات البث والمشاهدة في مجلد public

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Broadcaster يرسل العرض
    socket.on('offer', (data) => {
        socket.broadcast.emit('offer', data);
    });

    // Viewer يرسل الإجابة
    socket.on('answer', (data) => {
        socket.broadcast.emit('answer', data);
    });

    // تبادل ICE Candidates
    socket.on('ice-candidate', (data) => {
        socket.broadcast.emit('ice-candidate', data);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

server.listen(3000, () => console.log('Server running on http://localhost:3000'));
