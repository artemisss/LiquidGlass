import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import artworkUrl from '../../../assets/clarity.webp';
import { LiquidGlassCard } from './LiquidGlassCard.jsx';

function LiquidGlassExample() {
  const [refraction, setRefraction] = useState(100);

  return (
    <main className="scene">
      <div className="scene__glow scene__glow--one" />
      <div className="scene__glow scene__glow--two" />
      <header className="intro">
        <h1>Liquid Glass</h1>
        <p>Настройте преломление и посмотрите, как меняется изображение внутри стекла. Движок и фотография хранятся в проекте и доступны офлайн.</p>
        <label className="control" htmlFor="refraction">
          <span className="control__top"><span>Преломление</span><output>{refraction}</output></span>
          <input id="refraction" type="range" min="0" max="145" value={refraction} onChange={(event) => setRefraction(Number(event.target.value))} />
        </label>
      </header>
      <section className="artwork" aria-label="Демонстрация Liquid Glass">
        <img className="artwork__image" src={artworkUrl} alt="Красные складки на тёмно-синем фоне" />
        <LiquidGlassCard src={artworkUrl} refraction={refraction} className="glass-card" />
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><LiquidGlassExample /></React.StrictMode>,
);
