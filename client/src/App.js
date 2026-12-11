import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('calendar');
  const [rooms, setRooms] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState('2026-12-14');

  useEffect(() => {
    fetchRooms();
    fetchSchedules();
  }, []);

  const fetchRooms = async () => {
    const response = await fetch('http://localhost:3001/api/rooms');
    const data = await response.json();
    setRooms(data);
  };

  const fetchSchedules = async () => {
    const response = await fetch('http://localhost:3001/api/schedules');
    const data = await response.json();
    setSchedules(data);
  };

  const renderCalendarScreen = () => (
    <div className="screen">
      <h2>Lịch của tôi</h2>
      <div className="search-box">
        <input
          type="text"
          placeholder="Tìm theo nội dung..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="schedule-list">
        {schedules
          .filter(s => s.title.toLowerCase().includes(searchTerm.toLowerCase()))
          .map(schedule => (
            <div key={schedule.id} className="schedule-item">
              <h3>{schedule.title}</h3>
              <p>Ngày: {schedule.date}</p>
              <p>Trạng thái: {schedule.status}</p>
            </div>
          ))}
        {schedules.filter(s => s.title.toLowerCase().includes(searchTerm.toLowerCase())).length === 0 && (
          <p className="no-result">Không tìm thấy lịch phù hợp</p>
        )}
      </div>
    </div>
  );

  const renderRoomsScreen = () => (
    <div className="screen">
      <h2>Phòng họp</h2>
      <div className="date-picker">
        <label>Ngày: </label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>
      <div className="room-list">
        {rooms.map(room => {
          const roomSchedules = schedules.filter(
            s => s.roomId === room.id && 
                 s.date === selectedDate && 
                 s.status === 'active'
          );
          return (
            <div key={room.id} className="room-item">
              <h3>{room.name}</h3>
              <p>Sức chứa: {room.capacity}</p>
              <p>Số lịch: {roomSchedules.length}</p>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderBookingScreen = () => (
    <div className="screen">
      <h2>Đặt phòng mới</h2>
      <form className="booking-form">
        <div className="form-group">
          <label>Tiêu đề:</label>
          <input type="text" placeholder="Nhập tiêu đề cuộc họp" />
        </div>
        <div className="form-group">
          <label>Phòng:</label>
          <select>
            {rooms.map(room => (
              <option key={room.id} value={room.id}>{room.name}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Ngày:</label>
          <input type="date" />
        </div>
        <button type="submit">Đặt phòng</button>
      </form>
    </div>
  );

  return (
    <div className="app">
      <nav className="navbar">
        <button onClick={() => setCurrentScreen('calendar')}>Lịch của tôi</button>
        <button onClick={() => setCurrentScreen('rooms')}>Phòng họp</button>
        <button onClick={() => setCurrentScreen('booking')}>Đặt phòng</button>
      </nav>
      <main className="main-content">
        {currentScreen === 'calendar' && renderCalendarScreen()}
        {currentScreen === 'rooms' && renderRoomsScreen()}
        {currentScreen === 'booking' && renderBookingScreen()}
      </main>
    </div>
  );
}

export default App;
