import * as THREE from 'three';

// Tạo Canvas Texture cho Trái Đất
export function createEarthTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Ocean blue
  ctx.fillStyle = '#1e60b0';
  ctx.fillRect(0, 0, 512, 256);

  // Continents (green/brown blobs)
  ctx.fillStyle = '#3a8040';

  // North America
  ctx.beginPath();
  ctx.ellipse(120, 80, 45, 30, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // South America
  ctx.beginPath();
  ctx.ellipse(160, 170, 30, 45, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Eurasia
  ctx.beginPath();
  ctx.ellipse(340, 75, 70, 40, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Africa
  ctx.beginPath();
  ctx.ellipse(290, 145, 35, 45, 0, 0, Math.PI * 2);
  ctx.fill();

  // Australia
  ctx.beginPath();
  ctx.ellipse(420, 180, 25, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // Clouds (white translucent patches)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.beginPath();
  ctx.ellipse(200, 60, 80, 15, 0.1, 0, Math.PI * 2);
  ctx.ellipse(360, 160, 60, 12, -0.2, 0, Math.PI * 2);
  ctx.ellipse(100, 180, 50, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

// Tạo Canvas Texture cho Sao Mộc (Jupiter stripes)
export function createJupiterTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Base cream
  ctx.fillStyle = '#e4c49c';
  ctx.fillRect(0, 0, 512, 256);

  // Stripes
  const bands = [
    { y: 30, h: 20, color: '#c49464' },
    { y: 70, h: 30, color: '#a86c3e' },
    { y: 110, h: 15, color: '#d8b084' },
    { y: 135, h: 35, color: '#9e5a2b' },
    { y: 180, h: 25, color: '#be8854' },
    { y: 215, h: 20, color: '#966038' },
  ];

  bands.forEach((b) => {
    ctx.fillStyle = b.color;
    ctx.fillRect(0, b.y, 512, b.h);
  });

  // Great Red Spot
  ctx.fillStyle = '#c04828';
  ctx.beginPath();
  ctx.ellipse(320, 150, 30, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

// Tạo Canvas Texture cho Sao Thổ (Saturn stripes)
export function createSaturnTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#edd298';
  ctx.fillRect(0, 0, 512, 256);

  const bands = [
    { y: 40, h: 25, color: '#d4b474' },
    { y: 90, h: 40, color: '#c8a25c' },
    { y: 140, h: 30, color: '#dec084' },
    { y: 190, h: 20, color: '#b8944c' },
  ];

  bands.forEach((b) => {
    ctx.fillStyle = b.color;
    ctx.fillRect(0, b.y, 512, b.h);
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}
