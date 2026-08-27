import React from 'react';

export default function Header() {
  return (
    <header className="header">
      <div className="header__eyebrow">Sản phẩm STEM tương tác 3D</div>
      <h1 className="header__title">
        Khám phá bên trong
        <em>mô hình Hệ Mặt Trời</em>
      </h1>
      <p className="header__subtitle">
        Bật công tắc để chạy mô-tơ · Kéo để xem cấu tạo · Bấm vào từng bộ phận
      </p>
    </header>
  );
}
