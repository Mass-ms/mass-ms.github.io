/** サイト内パスに base を付ける（GitHub Pages のプロジェクトサイトでも壊れないように） */
export const url = (path = "") => {
  if (/^https?:\/\//.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
};

export const isExternal = (href: string) => /^https?:\/\//.test(href);

const escape = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** 著者リストの自分の名前を <strong> で囲む */
export const highlightAuthors = (authors: string, names: string[]) =>
  names.reduce(
    (html, name) => html.replaceAll(escape(name), `<strong>${escape(name)}</strong>`),
    escape(authors),
  );

export const year = (date: string) => date.slice(0, 4);
export const dotDate = (date: string) => date.replaceAll("-", ".");
