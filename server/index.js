const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// Mock data
let rooms = [
  { id: 1, name: 'Phòng A', capacity: 10 },
  { id: 2, name: 'Phòng B', capacity: 20 },
  { id: 3, name: 'Phòng C', capacity: 15 }
];

let schedules = [
  { id: 1, roomId: 1, title: 'Họp đội dự án', date: '2026-12-14', status: 'active' },
  { id: 2, roomId: 1, title: 'Review code', date: '2026-12-14', status: 'cancelled' },
  { id: 3, roomId: 2, title: 'Họp khách hàng', date: '2026-12-14', status: 'active' },
  { id: 4, roomId: 3, title: 'Training', date: '2026-12-14', status: 'active' }
];

// Get all rooms
app.get('/api/rooms', (req, res) => {
  res.json(rooms);
});

// Get all schedules
app.get('/api/schedules', (req, res) => {
  res.json(schedules);
});

// Create schedule
app.post('/api/schedules', (req, res) => {
  const newSchedule = {
    id: schedules.length + 1,
    ...req.body,
    status: 'active'
  };
  schedules.push(newSchedule);
  res.json(newSchedule);
});

// Update schedule
app.put('/api/schedules/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = schedules.findIndex(s => s.id === id);
  if (index !== -1) {
    schedules[index] = { ...schedules[index], ...req.body };
    res.json(schedules[index]);
  } else {
    res.status(404).json({ error: 'Schedule not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
