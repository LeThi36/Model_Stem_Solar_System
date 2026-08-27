import React from 'react';
import useStore from '../store/useStore';
import { PLANETS } from '../data/planets';
import PlanetIcon from './PlanetIcon';

export default function PlanetSelector() {
  const { selectedPlanet, selectPlanet } = useStore();
  const selectedIndex = PLANETS.findIndex((p) => p.id === selectedPlanet) + 1;

  return (
    <div className="planet-selector">
      <div className="planet-selector__list">
        {PLANETS.map((planet) => (
          <div
            key={planet.id}
            className={`planet-selector__item ${
              selectedPlanet === planet.id ? 'planet-selector__item--active' : ''
            }`}
            onClick={() => selectPlanet(planet.id)}
            role="button"
            tabIndex={0}
          >
            <div className="planet-selector__icon-wrapper">
              <PlanetIcon planet={planet} size={32} />
            </div>
            <span className="planet-selector__name">{planet.name}</span>
          </div>
        ))}
      </div>

      <div className="planet-selector__counter">
        <strong>{selectedIndex}</strong>/8
      </div>
    </div>
  );
}
