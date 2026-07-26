/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TYPESENSE_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}