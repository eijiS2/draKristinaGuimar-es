/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Endpoint que recebe o POST do formulário de contato. Ver .env.example */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
