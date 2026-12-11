import assert from "node:assert/strict";
import { test } from "node:test";
import { legacyIdRedirect, legacyRedirects } from "../src/lib/legacy-redirects";

test("old store IDs go to the store search, closed stores to their segment, unknown IDs to /lojas", () => {
  assert.equal(legacyIdRedirect("/loja/100"), "/lojas?q=Cacau+Show");
  assert.equal(legacyIdRedirect("/loja/107"), "/lojas?q=Baby%26H+Store");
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
  for (const path of ["/lojas", "/lojas/", "/segmentos/jeans", "/", "/lojasx"]) {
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
