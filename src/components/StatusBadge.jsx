import React from 'react';
import useStore from '../store/useStore';

export default function StatusBadge() {
  const isRunning = useStore((s) => s.isRunning);

  return (
    <div className={`status-badge ${isRunning ? 'status-badge--running' : 'status-badge--off'}`}>
      <span className="status-badge__dot" />
      {isRunning ? 'Dòng điện đang chạy' : 'Mô hình đã tắt'}
    </div>
  );
}
