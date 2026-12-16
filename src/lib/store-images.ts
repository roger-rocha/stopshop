export function getStoreImages(store: {
  photo: string;
  storefront: string | null;
  photos?: string[];
}, preferLogo = false) {
  const cover = preferLogo
    ? [store.photo, store.storefront]
    : [store.storefront, store.photo];
  return [...new Set([...cover, ...(store.photos ?? [])].filter((url): url is string => Boolean(url)))];
}

/** Texto alternativo conforme o papel da imagem no cadastro da loja. */
export function storeImageAlt(
  store: { name: string; photo: string; storefront: string | null; photos?: string[] },
  url: string,
) {
  const name = store.name.trim();
  if (url === store.photo) return `Logomarca da loja ${name}`;
  if (url === store.storefront) return `Fachada da loja ${name} no Stop Shop, em Brusque`;
  return `Foto ${(store.photos ?? []).indexOf(url) + 1} da loja ${name} no Stop Shop, em Brusque`;
}
