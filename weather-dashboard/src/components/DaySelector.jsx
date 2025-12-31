import React from 'react';

const DaySelector = ({ days, selectedDayIndex, onSelectDay }) => {
    if (!days || days.length === 0) return null;

    return (
        <div className="day-selector">
            <h3>Select Day for Hourly Graph</h3>
            <div className="days-grid">
                {days.map((day, index) => (
                    <button
                        key={index}
                        className={`day-btn ${selectedDayIndex === index ? 'active' : ''}`}
                        onClick={() => onSelectDay(index)}
                    >
                        {day}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default DaySelector;
