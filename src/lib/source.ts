/** "138 · ILAS 2026, p. 12" → "p. 138 · ILAS 2026, p. 12". Número sozinho é página do livro da FMUSP. */
export const formatSource = (page: string) => (/^\d/.test(page) ? `p. ${page}` : page);
