/// <reference types="vite/client" />

// Типы для import.meta.env: без них VITE_API_URL — просто string | undefined без подсказок
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
