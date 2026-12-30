import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GlassTabs } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-tabs';
import { GlassBadge } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-badge';
import { GlassCard } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-card';
import { GlassInput } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-input';
import { GlassSelect } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-select';
import { GlassActionButton } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-action-button';
import { GlassSlideToConfirm } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-slide-to-confirm';
import { Switch } from '../../context/liquid-glass-ui/source/components/liquid-glass/controls/Switch';
import { Checkbox } from '../../context/liquid-glass-ui/source/components/liquid-glass/controls/Checkbox';

const palettes = [
  { value: 'poppy', label: 'Мак', rotation: 0 },
  { value: 'iris', label: 'Ирис', rotation: 265 },
  { value: 'mint', label: 'Мята', rotation: 145 },
];
const surfaces = [
  { value: 'liquid', label: 'Прозрачное' },
  { value: 'hybrid', label: 'Гибридное' },
  { value: 'frosted', label: 'Матовое' },
];
const initial = { title: 'Алый мак', palette: 'poppy', surface: 'liquid', badge: true, caption: true };

function Gallery({ image }) {
  const [card, setCard] = useState(initial);
  const update = changes => setCard(previous => ({ ...previous, ...changes }));
  const palette = palettes.find(item => item.value === card.palette);

  function nextDesign() {
    const index = (palettes.indexOf(palette) + 1) % palettes.length;
    update({
      palette: palettes[index].value,
      surface: surfaces[index].value,
      title: ['Алый мак', 'Ирис', 'Мята'][index],
    });
  }

  return <>
    <h2>Конструктор обложки</h2>
    <div className="editor">
      <div className="artwork">
        <img src={image} alt="" style={{ filter: 'hue-rotate(' + palette.rotation + 'deg)' }} />
        {card.badge && <GlassBadge>Новое</GlassBadge>}
        <GlassCard live surface={card.surface} className="cover-title">
          <strong>{card.title.trim() || 'Без названия'}</strong>
          {card.caption && <span>Ботаника · Цветы крупным планом</span>}
        </GlassCard>
      </div>
      <div id="cover-options" className="options">
        <GlassTabs aria-label="Палитра" options={palettes} value={card.palette}
          onValueChange={value => value && update({ palette: value })} size="lg" />
        <GlassInput aria-label="Заголовок" clearLabel="Очистить заголовок" clearable
          placeholder="Заголовок" value={card.title} maxLength={28}
          onValueChange={title => update({ title })} size="lg" />
        <GlassSelect label="Стекло" options={surfaces} value={card.surface}
          onValueChange={value => value && update({ surface: value })} />
        <Switch label="Метка «Новое»" checked={card.badge} onChange={badge => update({ badge })} />
        <Checkbox label="Подпись коллекции" checked={card.caption} onChange={caption => update({ caption })} />
        <GlassActionButton onAction={nextDesign} resetAfter={1400} successLabel="Готово" pendingLabel="Меняем">
          Сменить
        </GlassActionButton>
        <GlassSlideToConfirm onConfirm={() => setCard(initial)} resetAfter={1500}
          pendingLabel="Сброс" successLabel="Сброшено" className="w-full">
          Сдвиньте для сброса
        </GlassSlideToConfirm>
      </div>
    </div>
  </>;
}

export function mountGallery(image) {
  createRoot(document.querySelector('#gallery')).render(<Gallery image={image} />);
}
