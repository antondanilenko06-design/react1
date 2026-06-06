import React, { useState } from 'react';
import './App.css';
import Task1 from './components/Task1';
import Task2 from './components/Task2';
import Task3 from './components/Task3';

function App() {
  const [activeTask, setActiveTask] = useState(1);

  const renderTask = () => {
    switch (activeTask) {
      case 1:
        return <Task1 />;
      case 2:
        return <Task2 />;
      case 3:
        return <Task3 />;
      default:
        return <Task1 />;
    }
  };

  return (
    <div className="App">
      <div className="nav-buttons">
        <button 
          className={activeTask === 1 ? 'active' : ''} 
          onClick={() => setActiveTask(1)}
        >
           Задание 1 - Дата
        </button>
        <button 
          className={activeTask === 2 ? 'active' : ''} 
          onClick={() => setActiveTask(2)}
        >
           Задание 2 - Акции
        </button>
        <button 
          className={activeTask === 3 ? 'active' : ''} 
          onClick={() => setActiveTask(3)}
        >
           Задание 3 - Шахматы
        </button>
      </div>
      <div className="content">
        {renderTask()}
      </div>
    </div>
  );
}

export default App;