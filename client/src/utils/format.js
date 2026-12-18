const DAY = 1000 * 60 * 60 * 24;

// 2500 -> "2 500 ₽"
export const formatPrice = (value) => `${Number(value).toLocaleString('ru-RU')} ₽`;

// "2027-01-10T00:00:00.000Z" -> "10.01.2027"
export const formatDate = (value) => new Date(value).toLocaleDateString('ru-RU');

// Сегодняшняя дата в формате для <input type="date">: "2026-12-18"
export function todayForInput() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

// Сколько суток между датами (0, если даты не выбраны или перепутаны)
export function countDays(start, end) {
  if (!start || !end) return 0;
  const days = Math.ceil((new Date(end) - new Date(start)) / DAY);
  return days > 0 ? days : 0;
}
