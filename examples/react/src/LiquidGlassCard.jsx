import React from 'react';
import '../../../liquid-glass.js';

let webGL2Supported;

function supportsWebGL2() {
  if (webGL2Supported !== undefined) return webGL2Supported;

  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2');
    webGL2Supported = Boolean(context);
    context?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webGL2Supported = false;
  }

  return webGL2Supported;
}

export function LiquidGlassCard({ src, refraction = 100, className = '' }) {
  if (!supportsWebGL2()) {
    return <div className={`glass-fallback ${className}`} role="status">Эффект требует поддержки WebGL 2. Изображение остаётся доступным на фоне.</div>;
  }

  return (
    <liquid-glass
      class={className}
      style={{ width: '100%', maxWidth: '720px' }}
      x="286.379429" y="268.517669"
      width="349.241141" height="260.964661" radius="30"
      refraction={String(refraction)} dispersion="63"
      highlight="100" blur="0"
      heading="Clarity"
      caption={'A fold of red silk\nagainst the blue.'}
      direction="vertical" color="#ffffff"
      zoom="1.15705" pan-x="-0.013173" pan-y="-0.063867"
      src={src}
    />
  );
}
