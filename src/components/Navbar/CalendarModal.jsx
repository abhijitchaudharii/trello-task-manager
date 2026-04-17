import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./calendar.css";

function CalendarModal({ onClose }) {

  const [date, setDate] = useState(new Date());

  return (
    <div className="calendar-overlay">

      <div className="calendar-modal">

        {/* Header */}
        <div className="calendar-header">
          <span>Select Date</span>
          <button onClick={onClose}>✕</button>
        </div>

        {/* Calendar */}
        <Calendar
          onChange={setDate}
          value={date}
        />

      </div>

    </div>
  );
}

export default CalendarModal;