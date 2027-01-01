/**
 * Endereço oficial do app. Enquanto for null, nenhum aviso de mudança aparece.
 * Preencher só depois que o domínio novo estiver no ar e testado, ex.: 'https://veteranomed.com.br'.
 */
const OFFICIAL_URL: string | null = null;

/** Endereços antigos, que continuam funcionando e mostram o aviso. */
const OLD_HOSTS = ['helpsutura.vercel.app'];

/** Endereço novo, se este aparelho estiver usando um antigo; senão, null. */
export const NEW_ADDRESS: string | null =
  OFFICIAL_URL && OLD_HOSTS.includes(window.location.hostname) ? OFFICIAL_URL : null;

/** Sem "https://", para mostrar na tela. */
export const addressLabel = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
