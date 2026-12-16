/**
 * 301 redirects from the old stopshop.com.br (PHP) site to the new pages.
 *
 * The old URL inventory comes from the Wayback Machine (CDX index of
 * stopshop.com.br) plus the URLs Google Search Console reported with
 * impressions. Old store and category IDs were resolved to names from archived
 * copies of each page.
 */
import { LEGACY_CATEGORY_SEGMENTS, LEGACY_STORE_DESTINATIONS } from "./legacy-redirect-ids";

type LegacyRedirect = { source: string; destination: string; statusCode: 301 };

const redirect = (source: string, destination: string): LegacyRedirect => ({ source, destination, statusCode: 301 });
const many = (sources: string[], destination: string) => sources.map((source) => redirect(source, destination));

/**
 * Old /loja/{id} and /lojas/categoria/{id} pages. These run in the proxy rather
 * than next.config.ts because config redirects decode the destination query
 * (some closed stores and old categories go to a search in /lojas?q=…).
 */
export function legacyIdRedirect(pathname: string): string | null {
  const category = pathname.match(/^\/lojas\/categoria(?:\/(\d+))?(?:\/.*)?$/i);
  if (category) return (category[1] && LEGACY_CATEGORY_SEGMENTS[category[1]]) || "/lojas";
  const store = pathname.match(/^\/loja(?:\/(\d+))?(?:\/.*)?$/i);
  if (store) return (store[1] && LEGACY_STORE_DESTINATIONS[store[1]]) || "/lojas";
  return null;
}

/** Whether an old /loja/{id} URL redirects to this store page. */
export function isLegacyStoreDestination(pathname: string) {
  return Object.values(LEGACY_STORE_DESTINATIONS).includes(pathname);
}

export function legacyRedirects(): LegacyRedirect[] {
  return [
    // Old home page variants.
    ...many(["/index", "/index.php", "/index.html", "/index2.htm", "/default.html", "/web", "/web/index.php", "/site"], "/"),

    // Store directory: A–Z (and "0-9") letter pages, "todas" and old PHP listings.
    // Old store and category IDs are handled by legacyIdRedirect() in the proxy instead.
    redirect("/lojas/:letter([a-zA-Z0-9])", "/lojas"),
    ...many([
      "/lojas/todas", "/lojas/buscar_lojas.php", "/lojas.php", "/lojas.html", "/lojas-alfa.php", "/loja.php", "/loja-perfil.php",
      "/segmento.php", "/segmento-lista.php", "/resultBusca.php", "/index/buscar-lojas",
      "/web/lojas.php", "/web/loja.php", "/web/lojas_segmento.php", "/web/busca_lojas.php", "/catarina/:path*",
      // Old store guide PDFs; the directory is their current equivalent.
      "/pdf/GuiadeLojas.pdf", "/pdf/GuiadeCompras.pdf",
    ], "/lojas"),

    // Institutional pages.
    ...many(["/stopshop", "/stopshop/sobre", "/stopshop.php", "/stopshop.htm", "/stopshop.html", "/sobre.php", "/institucional.php", "/historico.html", "/web/stopshop.php", "/stopshop/quem_somos.htm", "/stopshop/publico.htm"], "/sobre"),
    ...many(["/stopshop/praca-alimentacao", "/alimentacao", "/stopshop/praca.htm"], "/segmentos/alimentacao"),
    ...many(["/stopshop/tendencias/:path*", "/noticias/:path*", "/noticias.php", "/noticia.php", "/exibe_noticia.php", "/web/noticias.php", "/web/noticia.php"], "/blog"),
    ...many(["/trabalhe-conosco/:path+", "/trabalhe-conosco.php", "/web/trabalhe_conosco.php"], "/trabalhe-conosco"),
    ...many(["/cadastro-de-cliente/:path*", "/web/cadastro.php"], "/cadastro"),
    ...many(["/contato/:path+", "/contato.php", "/web/fale_conosco.php", "/web/sac.php", "/faq"], "/contato"),
    ...many(["/localizacao.php", "/web/localizacao.php", "/horarios", "/loc.php", "/roteiro.php", "/mapa.htm", "/stopshop/horarios.htm", "/stopshop/localiza.htm", "/stopshop/estacionamento.htm"], "/localizacao"),
    ...many(["/servicos.php", "/servicos.htm", "/servicos.html", "/servico-lista.php", "/web/servicos.php", "/stopshop/estrutura.htm"], "/servicos"),
    ...many(["/abra-sua-loja", "/cadastro_lojistas.php", "/anuncie.htm"], "/abra-uma-loja"),
    ...many(["/stopcred", "/regulamento.php", "/regulamento.html"], "/"),

    // Segment pages from the older (pre-2017) site.
    ...many(["/fem.php", "/fem.htm"], "/segmentos/moda-feminina"),
    redirect("/masc.php", "/segmentos/moda-masculina"),
    redirect("/jeans.php", "/segmentos/jeans"),
    redirect("/inf.php", "/segmentos/moda-infantil"),
    redirect("/cama.php", "/segmentos/cama-mesa-banho"),
    redirect("/alim.php", "/segmentos/alimentacao"),
    redirect("/acess.php", "/segmentos/acessorios"),
    redirect("/bele.php", "/segmentos/beleza-e-bem-estar"),
    redirect("/farma.php", "/segmentos/farmacia"),
    redirect("/fac.php", "/segmentos/servicos"),
    ...many(["/intimo.php", "/intimo.htm"], "/lojas?q=lingerie"),
    ...many(["/guia.php", "/guias.php", "/web/guias.php", "/site/resultado_pesquisa.php", "/malha.php"], "/lojas"),
    ...many(["/lojistas.php"], "/abra-uma-loja"),
    redirect("/web/trabalhe_conosco_act.php", "/trabalhe-conosco"),
    ...many(["/terreo.htm", "/superior.htm", "/subsolo.htm", "/garagem.htm", "/imprimir-roteiro.php", "/br101.htm", "/br116.htm", "/br470.htm"], "/localizacao"),
    // Old campaigns, news and media pages.
    ...many([
      "/promocoes.php", "/web/promocoes.php", "/web/promocoes_paginacao.php", "/agenda.php", "/web/agenda.php", "/web/agenda_paginacao.php",
      "/revista.php", "/web/revista.php", "/videos.php", "/web/videos.php", "/desfile02.php", "/eventos.html",
      "/web/verao:year(\\d{4}).php", "/web/inverno:year(\\d{4}).php",
    ], "/blog"),
  ];
}
