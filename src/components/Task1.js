import React from 'react';


const getTodayDate = () => {
  const today = new Date();
  const options = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric', 
    weekday: 'long' 
  };
  return today.toLocaleDateString('ru-RU', options);
};

function Task1() {
  return (
    <div className="task-card">
      <h1> Сегодняшняя дата</h1>
      <div className="date">{getTodayDate()}</div>
    </div>
  );
}

export default Task1;