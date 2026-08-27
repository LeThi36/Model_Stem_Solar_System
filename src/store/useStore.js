import { create } from 'zustand';

const SPEED_MAP = {
  slow: 0.3,
  medium: 1,
  fast: 3,
};

const useStore = create((set) => ({
  // Hành tinh đang chọn
  selectedPlanet: 'neptune',
  selectPlanet: (id) => set({ selectedPlanet: id }),

  // Trạng thái mô-tơ
  isRunning: true,
  toggleMotor: () => set((state) => ({ isRunning: !state.isRunning })),

  // Tốc độ quay
  speedLevel: 'fast',
  speedMultiplier: SPEED_MAP.fast,
  setSpeed: (level) =>
    set({
      speedLevel: level,
      speedMultiplier: SPEED_MAP[level] || 1,
    }),

  // Tooltip bộ phận
  hoveredPart: null,
  setHoveredPart: (part) => set({ hoveredPart: part }),
}));

export default useStore;
