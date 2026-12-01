/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public base URL of the domain search API, e.g. https://api.kuber.co.zw. Optional. */
  readonly VITE_DOMAIN_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
