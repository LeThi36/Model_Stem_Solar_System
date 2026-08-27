import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../store/useStore';
import { PLANETS } from '../data/planets';
import PlanetIcon from './PlanetIcon';

export default function InfoPanel() {
  const selectedPlanet = useStore((s) => s.selectedPlanet);
  const planet = PLANETS.find((p) => p.id === selectedPlanet) || PLANETS[0];

  return (
    <div className="info-panel">
      <AnimatePresence mode="wait">
        <motion.div
          key={planet.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <div className="info-panel__number">
            Hành tinh số {planet.number}
          </div>

          <div className="info-panel__header">
            <div className="info-panel__icon-container">
              <PlanetIcon planet={planet} size={44} />
            </div>
            <h2 className="info-panel__name">{planet.name}</h2>
          </div>

          <p className="info-panel__subtitle">{planet.subtitle}</p>

          <p className="info-panel__desc">{planet.description}</p>

          <div className="stat-grid">
            <div className="stat-card">
              <div className="stat-card__label">Nhiệt độ TB</div>
              <div className="stat-card__value">{planet.temperature}</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__label">1 năm dài</div>
              <div className="stat-card__value">{planet.yearLength}</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__label">Mặt trăng</div>
              <div className="stat-card__value">{planet.moons}</div>
            </div>
          </div>

          <button className="cta-button">
            Khám phá {planet.name}
            <span className="cta-button__arrow">→</span>
          </button>

          <div className="info-panel__note">
            Trong mô hình thật, các thanh thép truyền chuyển động từ mô-tơ tới từng hành tinh.
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
