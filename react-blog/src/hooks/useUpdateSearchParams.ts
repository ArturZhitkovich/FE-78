import { useSearchParams } from "react-router";

export const useUpdateSearchParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const updateParams = (changes: Record<string, string>) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(changes).forEach(([key, value]) => {
          if (value) next.set(key, value);
          else next.delete(key);// пустое значение — убираем из адреса
        });
        return next;
      },
      { replace: true },// не засоряем историю каждой буквой
    );
  };

  return { searchParams, updateParams };
};