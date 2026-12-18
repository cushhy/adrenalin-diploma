// Справочники для машин: классы (вкладки каталога) и типы КПП
export const CAR_CLASSES = [
  { value: 'business', label: 'Бизнес' },
  { value: 'comfort-plus', label: 'Комфорт+' },
  { value: 'comfort', label: 'Комфорт' },
];

export const TRANSMISSIONS = ['Автомат', 'Механика', 'Робот', 'Вариатор'].map((value) => ({
  value,
  label: value,
}));

export const classLabel = (value) =>
  CAR_CLASSES.find((item) => item.value === value)?.label ?? 'Комфорт';
