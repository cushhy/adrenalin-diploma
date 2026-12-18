import { useEffect, useState } from 'react';
import { api } from '../api';

// Загружает данные по адресу и сам следит за состоянием «грузится / ошибка / готово».
// Если path = null, ничего не загружает (нужно для формы «новая машина»).
export function useFetch(path) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(path));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!path) {
      setLoading(false);
      return;
    }

    let cancelled = false; // чтобы не обновлять состояние, если компонент уже ушёл со страницы
    setLoading(true);
    setError(null);

    api(path)
      .then((result) => !cancelled && setData(result))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, [path]);

  return { data, loading, error };
}
