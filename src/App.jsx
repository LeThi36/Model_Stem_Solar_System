import React from 'react';
import Header from './components/Header';
import SceneViewer from './components/SceneViewer';
import InfoPanel from './components/InfoPanel';
import PlanetSelector from './components/PlanetSelector';

export default function App() {
  return (
    <>
      <div className="app-bg" />
      <div className="app">
        <Header />
        <div className="main-layout">
          <SceneViewer />
          <InfoPanel />
        </div>
        <PlanetSelector />
      </div>
    </>
  );
}
