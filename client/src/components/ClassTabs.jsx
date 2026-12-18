import { CAR_CLASSES } from '../utils/carOptions';

const TABS = [{ value: 'all', label: 'Все' }, ...CAR_CLASSES];

// Вкладки классов авто — фильтр каталога
export default function ClassTabs({ value, onChange }) {
  return (
    <div className="class-tabs" role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={value === tab.value}
          className={`class-tabs__item ${value === tab.value ? 'class-tabs__item--active' : ''}`}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
