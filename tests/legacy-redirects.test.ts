import assert from "node:assert/strict";
import { test } from "node:test";
import { isLegacyStoreDestination, legacyIdRedirect, legacyRedirects } from "../src/lib/legacy-redirects";

test("old store IDs go to the store page, closed stores to their segment, unknown IDs to /lojas", () => {
  assert.equal(legacyIdRedirect("/loja/100"), "/lojas/cacau-show");
  assert.equal(legacyIdRedirect("/loja/107"), "/lojas/baby-h-store");
  assert.equal(legacyIdRedirect("/loja/94"), "/segmentos/jeans");
  assert.equal(legacyIdRedirect("/loja/999999"), "/lojas");
  assert.equal(legacyIdRedirect("/loja/Hiatto"), "/lojas");
  assert.equal(legacyIdRedirect("/loja"), "/lojas");
});

test("old category IDs map to segments or searches", () => {
  assert.equal(legacyIdRedirect("/lojas/categoria/1"), "/segmentos/moda-feminina");
  assert.equal(legacyIdRedirect("/lojas/categoria/21"), "/lojas?q=pijama");
  assert.equal(legacyIdRedirect("/lojas/categoria/999"), "/lojas");
});

test("new routes are never treated as legacy", () => {
  for (const path of ["/lojas", "/lojas/", "/lojas/milkymoo", "/lojas/categoria-nova", "/segmentos/jeans", "/", "/lojasx"]) {
    assert.equal(legacyIdRedirect(path), null, path);
  }
});

test("config redirects are permanent 301s and never shadow a new page", () => {
  const pages = ["/", "/sobre", "/lojas", "/servicos", "/abra-uma-loja", "/localizacao", "/contato", "/trabalhe-conosco", "/blog", "/cadastro", "/denuncia"];
  for (const rule of legacyRedirects()) {
    assert.equal(rule.statusCode, 301, rule.source);
    assert.equal(pages.includes(rule.source), false, rule.source);
  }
});

test("old store and category ID paths match regardless of case", () => {
  assert.equal(legacyIdRedirect("/Loja/107"), "/lojas/baby-h-store");
  assert.equal(legacyIdRedirect("/LOJAS/CATEGORIA/1"), "/segmentos/moda-feminina");
  assert.equal(legacyIdRedirect("/Lojas"), null);
});

test("specific legacy pages keep their closest current equivalent", () => {
  const destination = (source: string) => legacyRedirects().find((rule) => rule.source === source)?.destination;
  assert.equal(destination("/lojas/:letter([a-zA-Z0-9])"), "/lojas");
  assert.equal(destination("/farma.php"), "/segmentos/farmacia");
  assert.equal(destination("/fac.php"), "/segmentos/servicos");
  assert.equal(destination("/pdf/GuiadeLojas.pdf"), "/lojas");
  assert.equal(destination("/pdf/GuiadeCompras.pdf"), "/lojas");
  assert.equal(destination("/stopshop/publico.htm"), "/sobre");
});

test("only store pages that receive old URLs fall back to the directory when the store is gone", () => {
  assert.equal(isLegacyStoreDestination("/lojas/cacau-show"), true);
  assert.equal(isLegacyStoreDestination("/lojas/milkymoo"), false);
});
