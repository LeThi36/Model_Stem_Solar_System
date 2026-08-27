import React from 'react';
import useStore from '../store/useStore';

export default function Toolbar() {
  const { isRunning, toggleMotor, speedLevel, setSpeed } = useStore();

  const speeds = [
    { key: 'slow', label: 'Chậm' },
    { key: 'medium', label: 'Vừa' },
    { key: 'fast', label: 'Nhanh' },
  ];

  return (
    <div className="toolbar">
      <div className="toolbar__left">
        <span className="toolbar__label">Mô tơ</span>

        <div
          className={`toggle ${isRunning ? 'toggle--on' : 'toggle--off'}`}
          onClick={toggleMotor}
          role="switch"
          aria-checked={isRunning}
          tabIndex={0}
        >
          <div className="toggle__status">
            {isRunning ? 'Đang chạy' : 'Đã tắt'}
          </div>
          <div className="toggle__track">
            <div className="toggle__thumb" />
          </div>
          <span className="toggle__text">
            {isRunning ? 'Tắt mô hình' : 'Bật mô hình'}
          </span>
        </div>
      </div>

      <div className="toolbar__right">
        <span className="toolbar__label">Tốc độ</span>
        <div className="speed-group">
          {speeds.map((s) => (
            <button
              key={s.key}
              className={`speed-btn ${speedLevel === s.key ? 'speed-btn--active' : ''}`}
              onClick={() => setSpeed(s.key)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
