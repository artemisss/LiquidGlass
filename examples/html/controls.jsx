import { useState } from 'react';
import { mountGallery } from './gallery';
import { mountKit } from './kit';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { GlassButton } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-button';
import { RangeSlider } from '../../context/liquid-glass-ui/source/components/liquid-glass/controls/RangeSlider';

const settings = [
  ['refraction', 'Преломление', 145, 110],
  ['dispersion', 'Цветные края', 250, 78],
  ['highlight', 'Блик', 200, 135],
  ['blur', 'Размытие', 24, 2],
];
const defaults = Object.fromEntries(settings.map(([name,,,value]) => [name,value]));

function Controls({ glass, selectShape }) {
  const [selected, setSelected] = useState(0);
  const [values, setValues] = useState(defaults);

  function choose(index) {
    setSelected(index);
    selectShape(index);
  }

  function reset() {
    setValues(defaults);
    for (const [name,value] of Object.entries(defaults)) glass.setAttribute(name,value);
    choose(0);
  }

  return <>
    {createPortal(['Линза','Плашка','Панель'].map((label,index) =>
      <GlassButton key={label} surface="liquid" tint={0.42} size="md"
        aria-pressed={selected === index} onClick={() => choose(index)}>
        {label}
      </GlassButton>
    ), document.querySelector('nav'))}
    <div className="sliders">
      {settings.map(([name,label,max]) =>
        <RangeSlider key={name} name={name} label={label} value={values[name]}
          min={0} max={max} step={1} restFrost={0} size="md" theme="light"
          startIcon="none" endIcon="none" onChange={value => {
            glass.setAttribute(name,value);
            setValues(previous => ({...previous,[name]:value}));
          }} />
      )}
    </div>
    <GlassButton id="restore" size="lg" surface="liquid" tint={0.25} onClick={reset}>Сбросить</GlassButton>
  </>;
}

window.mountControls = (glass, selectShape) => {
  for (const [name,value] of Object.entries(defaults)) glass.setAttribute(name,value);
  selectShape(0);
  createRoot(document.querySelector('#controls')).render(<Controls glass={glass} selectShape={selectShape} />);
  mountGallery(glass.getAttribute('src'));
  mountKit(glass.getAttribute('src'));
};
