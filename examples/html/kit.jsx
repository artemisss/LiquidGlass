import { GlassTabBar, GlassTabBarPanel } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-tab-bar';
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupText } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-button-group';
import { GlassCounter } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-counter';
import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-dropdown-menu';
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuCheckboxItem, GlassMenuSeparator, GlassMenuRadioGroup, GlassMenuRadioItem } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-menu';
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle, GlassPopoverDescription, GlassPopoverClose } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-popover';
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogFooter, GlassDialogClose } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-dialog';
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-accordion';
import { GlassDateReel } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-date-reel';
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem, GlassCarouselControls } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-carousel';
import { GlassSearch } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-search';
import { GlassButton } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-button';
import { GlassToaster, toast } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-toast';
import { sweepPage, sweepFrom } from '../../context/liquid-glass-ui/source/components/liquid-glass/glass-sweep';
import { useState } from 'react';
import { createRoot } from 'react-dom/client';

const examples = [
  ['GlassTabBar', 'Навигация'],
  ['GlassButtonGroup', 'Группа кнопок'],
  ['GlassDropdownMenu', 'Быстрые действия'],
  ['GlassMenu', 'Меню с настройками'],
  ['GlassPopover', 'Всплывающая панель'],
  ['GlassDialog', 'Диалог'],
  ['GlassAccordion', 'Раскрывающийся список'],
  ['GlassDateReel', 'Выбор даты'],
  ['GlassToaster', 'Уведомления'],
  ['sweepPage', 'Смена фона'],
  ['GlassCarousel', 'Карусель'],
];
const sections = {
  GlassButton: ['optics','Кнопка'],
  RangeSlider: ['controls','Ползунок'],
  GlassTabs: ['gallery','Вкладки'],
  GlassBadge: ['gallery','Метка'],
  GlassCard: ['gallery','Карточка'],
  GlassInput: ['cover-options','Поле ввода'],
  GlassSelect: ['cover-options','Выбор материала'],
  Switch: ['cover-options','Переключатель'],
  Checkbox: ['cover-options','Флажок'],
  GlassActionButton: ['cover-options','Кнопка действия'],
  GlassSlideToConfirm: ['cover-options','Подтверждение сдвигом'],
};
const layers = [
  { value: 'lab', label: 'Лаборатория', icon: <span>◉</span>,
    items: Object.entries(sections).map(([value,[,label]]) => ({ value, label, keywords: [value] })) },
  { value: 'kit', label: 'Компоненты', icon: <span>✦</span>,
    items: [...examples,['GlassCounter','Счётчик'],['GlassSearch','Поиск']].map(([value,name]) => ({ value, label: name, keywords: [value] })) },
];

function jump(item) {
  const id = sections[item.value]?.[0] ?? (item.value === 'GlassCounter' ? 'GlassButtonGroup' : item.value);
  document.getElementById(id)?.scrollIntoView({ block: 'center' });
}

function TabIcon({ children }) {
  return <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>;
}

const tabs = [
  { value: 'all', label: 'Альбом', icon: <TabIcon>
    <rect x="3.5" y="5" width="21" height="18" rx="4" />
    <circle cx="10" cy="11" r="1.6" />
    <path d="m5 21 5-5 3 3 6-7 5 5" />
  </TabIcon> },
  { value: 'likes', label: 'Любимые', icon: <TabIcon>
    <path d="M14 23C10 20 3.5 15 3.5 10a5.6 5.6 0 0 1 10.5-2.7A5.6 5.6 0 0 1 24.5 10C24.5 15 18 20 14 23Z" />
  </TabIcon> },
  { value: 'recent', label: 'Недавние', icon: <TabIcon>
    <circle cx="14" cy="14" r="10" />
    <path d="M14 8v6l4 2.5" />
  </TabIcon> },
];

function Navigation() {
  return <GlassTabBar items={tabs} aria-label="Фото" defaultValue="all" lens="liquid">
    {tabs.map(({value}, index) => <GlassTabBarPanel key={value} value={value}>
      {['36 фотографий','8 избранных','3 новых снимка'][index]}
    </GlassTabBarPanel>)}
  </GlassTabBar>;
}

function Counter() {
  const [count, setCount] = useState(12);
  return <GlassButtonGroup aria-label="Количество снимков">
    <GlassButtonGroupItem aria-label="Уменьшить" disabled={!count} onClick={() => setCount(count-1)}>−</GlassButtonGroupItem>
    <GlassButtonGroupText><GlassCounter value={count} /></GlassButtonGroupText>
    <GlassButtonGroupItem aria-label="Увеличить" onClick={() => setCount(count+1)}>+</GlassButtonGroupItem>
  </GlassButtonGroup>;
}

function Actions() {
  const [angle, setAngle] = useState(0);
  return <>
    <span aria-hidden="true" style={{fontSize:32, transform:'rotate('+angle+'deg)', transition:'transform .35s'}}>↑</span>
    <GlassDropdownMenu over="center">
      <GlassDropdownMenuTrigger>Повернуть</GlassDropdownMenuTrigger>
      <GlassDropdownMenuContent>
        <GlassDropdownMenuItem onSelect={() => setAngle(angle-90)}>Влево</GlassDropdownMenuItem>
        <GlassDropdownMenuItem onSelect={() => setAngle(angle+90)}>Вправо</GlassDropdownMenuItem>
        <GlassDropdownMenuItem onSelect={() => setAngle(0)}>Сбросить</GlassDropdownMenuItem>
      </GlassDropdownMenuContent>
    </GlassDropdownMenu>
  </>;
}

function Menu() {
  const [grid, setGrid] = useState(true);
  const [size, setSize] = useState('Средний');
  return <>
    <span>{size} размер · {grid ? 'с сеткой' : 'без сетки'}</span>
    <GlassMenu>
      <GlassMenuTrigger>Вид</GlassMenuTrigger>
      <GlassMenuContent align="center">
        <GlassMenuCheckboxItem value="grid" checked={grid} onCheckedChange={setGrid}>Сетка</GlassMenuCheckboxItem>
        <GlassMenuSeparator />
        <GlassMenuRadioGroup value={size} onValueChange={setSize}>
          {['Малый','Средний','Большой'].map(name => <GlassMenuRadioItem key={name} value={name}>{name}</GlassMenuRadioItem>)}
        </GlassMenuRadioGroup>
      </GlassMenuContent>
    </GlassMenu>
  </>;
}

function Info() {
  return <GlassPopover>
    <GlassPopoverTrigger>О снимке</GlassPopoverTrigger>
    <GlassPopoverContent>
      <GlassPopoverTitle>Алый мак</GlassPopoverTitle>
      <GlassPopoverDescription>Фотография из примера Clarity. Формат WebP.</GlassPopoverDescription>
      <GlassPopoverClose variant="solid">Закрыть</GlassPopoverClose>
    </GlassPopoverContent>
  </GlassPopover>;
}

function Favorite() {
  const [liked, setLiked] = useState(false);
  const action = liked ? 'Убрать из избранного' : 'В избранное';
  return <GlassDialog>
    <GlassDialogTrigger>{action}</GlassDialogTrigger>
    <GlassDialogContent className="favorite-dialog">
      <GlassDialogTitle>{liked ? 'Убрать снимок из избранного?' : 'Добавить снимок в избранное?'}</GlassDialogTitle>
      <GlassDialogDescription>Выбор сохранится до перезагрузки страницы.</GlassDialogDescription>
      <GlassDialogFooter>
        <GlassDialogClose>Отмена</GlassDialogClose>
        <GlassDialogClose variant="solid" onClick={() => setLiked(!liked)}>{liked ? 'Убрать' : 'Добавить'}</GlassDialogClose>
      </GlassDialogFooter>
    </GlassDialogContent>
  </GlassDialog>;
}

function Tips() {
  return <GlassAccordion variant="tiles" className="w-full gap-2">
      <GlassAccordionItem value="lens">
        <GlassAccordionTrigger>Как двигать линзу?</GlassAccordionTrigger>
        <GlassAccordionContent>Перетащите её на фотографии или выберите клавишей Tab и двигайте стрелками.</GlassAccordionContent>
      </GlassAccordionItem>
      <GlassAccordionItem value="offline">
        <GlassAccordionTrigger>Нужен интернет?</GlassAccordionTrigger>
        <GlassAccordionContent>Для работы достаточно открыть файл lab.html. Код и изображение уже внутри.</GlassAccordionContent>
      </GlassAccordionItem>
  </GlassAccordion>;
}

function Calendar() {
  const [date,setDate] = useState('2026-12-30');
  return <>
    <GlassDateReel mode="date" locale="ru-RU" aria-label="Дата съёмки" defaultValue={date} onValueChange={setDate} />
    <output>{date?.split('-').reverse().join('.')}</output>
  </>;
}

function changeBackground(event) {
  const change = () => document.body.classList.toggle('lilac');
  if (!sweepPage({ ...sweepFrom(event.currentTarget), from:'left', work:Promise.resolve(), change })) change();
}

function Slides({image}) {
  return <GlassCarousel aria-label="Оттенки" className="w-full">
    <GlassCarouselSlides>
      {[0,65,145,210,265].map(angle => <GlassCarouselItem key={angle}>
        <img alt={'Поворот оттенка на '+angle+'°'} src={image} className="w-full rounded-3xl object-cover" style={{height:200,filter:'hue-rotate('+angle+'deg)'}} />
      </GlassCarouselItem>)}
    </GlassCarouselSlides>
    <GlassCarouselControls />
  </GlassCarousel>;
}

export function mountKit(image) {
  const demos = {
    GlassTabBar: <Navigation />,
    GlassButtonGroup: <Counter />,
    GlassDropdownMenu: <Actions />,
    GlassMenu: <Menu />,
    GlassPopover: <Info />,
    GlassDialog: <Favorite />,
    GlassAccordion: <Tips />,
    GlassDateReel: <Calendar />,
    GlassToaster: <GlassButton onClick={() => toast.success('Снимок готов', { description:'Алый мак · WebP' })}>Показать уведомление</GlassButton>,
    sweepPage: <GlassButton onClick={changeBackground}>Сменить фон</GlassButton>,
    GlassCarousel: <Slides image={image} />,
  };
  createRoot(document.querySelector('#kit')).render(<>
    <h2>Компоненты</h2>
    <div id="GlassSearch">
      <GlassSearch className="w-full" label="Поиск компонентов" placeholder="Поиск по названию" layers={layers} onAction={jump} />
    </div>
    <div className="sample-grid">
      {examples.map(([id,title]) => <article key={id} id={id}>
        <h3>{title}</h3>
        <code>{id}{id === 'GlassButtonGroup' && ' + GlassCounter'}</code>
        <div className="sample">{demos[id]}</div>
      </article>)}
    </div>
    <GlassToaster title="Уведомления" />
  </>);
}
