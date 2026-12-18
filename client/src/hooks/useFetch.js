import { useEffect, useState } from 'react';
import { api } from '../api';

export function useFetch(path) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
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