import assert from "node:assert/strict";
import { test } from "node:test";
import type { Store } from "@/db/schema";
import { DEFAULT_PAGE_SEO, DEFAULT_SEO_SETTINGS, resolvePageSeo } from "./seo";
import { storeImageAlt } from "./store-images";
import { relatedStores, storeLocationLabel, storeSchemaType, storeSegments, storeSeoDefaults, storeStructuredData } from "./store-page";
import { instagramLink, phoneE164, whatsappLink } from "./utils";

const store: Store = {
  id: 1, name: "MilkyMoo ", slug: "milkymoo", photo: "https://cdn.example/logo.png", storefront: null, photos: [],
  description: "Milkshakes cremosos e coloridos.", instagram: "milkymoo_stopshop", categories: ["Alimentação"], segment: "alimentacao",
  phone: "(49) 9824-9554", whatsapp: "(49) 9824-9554", location: "Quiosque - Piso Térreo", floor: "Térreo", featured: false, createdAt: 0, updatedAt: 0,
};
const contact = {
  phone: "4732557000", whatsapp: "", email: "", addressLine1: "Rodovia Antônio Heil, 635", addressLine2: "", neighborhood: "",
  city: "Brusque", state: "SC", zip: "88352-288", hours: "", sundayNote: "",
};

test("automatic SEO uses the store record and keeps the description at a search-friendly length", () => {
  const seo = storeSeoDefaults(store);
  assert.equal(seo.title, "MilkyMoo em Brusque, SC");
  assert.equal(seo.description, "MilkyMoo no Stop Shop, em Brusque (SC). Milkshakes cremosos e coloridos.");
  const long = storeSeoDefaults({ ...store, description: "Uma loja com\n muitas opções, estilos e tendências para a família. ".repeat(8) }).description;
  assert.ok(long.length <= 160 && long.length > 130, String(long.length));
  assert.match(long, /[a-zà-ú]…$/);
  assert.match(storeSeoDefaults({ ...store, description: "  " }).description, /Quiosque - Piso Térreo\. Veja contatos/);
});

test("the share image prefers the storefront, then photos, then the logo, with a matching alt text", () => {
  const photos = ["https://cdn.example/a.jpg", "https://cdn.example/b.jpg"];
  const full = { ...store, photos, storefront: "https://cdn.example/front.jpg" };
  assert.equal(storeSeoDefaults(full).image, full.storefront);
  assert.equal(storeSeoDefaults({ ...store, photos }).image, photos[0]);
  assert.equal(storeSeoDefaults(store).image, store.photo);
  assert.equal(storeSeoDefaults({ ...store, photo: "" }).image, undefined);
  assert.deepEqual([full.photo, full.storefront, photos[1]].map((url) => storeImageAlt(full, url)), [
    "Logomarca da loja MilkyMoo",
    "Fachada da loja MilkyMoo no Stop Shop, em Brusque",
    "Foto 2 da loja MilkyMoo no Stop Shop, em Brusque",
  ]);
  const resolve = (page: object) => resolvePageSeo(DEFAULT_SEO_SETTINGS, { ...DEFAULT_PAGE_SEO, ...page }, storeSeoDefaults(full), "/lojas/milkymoo").imageAlt;
  assert.equal(resolve({}), "Fachada da loja MilkyMoo no Stop Shop, em Brusque");
  assert.equal(resolve({ imageAlt: "Equipe" }), "Equipe");
  assert.equal(resolve({ image: "/campanha.jpg" }), "MilkyMoo em Brusque, SC");
});

test("schema types follow the kind of business and fall back to a valid generic type", () => {
  const type = (name: string, segment: string, categories: string[] = []) => storeSchemaType({ name, segment, categories });
  assert.equal(type("Cardium", "moda-feminina"), "ClothingStore");
  assert.equal(type("Academia Fashion", "moda-feminina"), "ClothingStore");
  assert.equal(type("Farmácia Farmazul", "servicos", ["Serviços", "Farmácia"]), "Pharmacy");
  assert.equal(type("Neo Vida", "servicos", ["Odontologia"]), "Dentist");
  assert.equal(type("Academia PHD", "servicos"), "ExerciseGym");
  assert.equal(type("Restaurante Degustu’s", "alimentacao"), "Restaurant");
  assert.equal(type("Donna Café", "alimentacao"), "CafeOrCoffeeShop");
  assert.equal(type("Subway", "alimentacao"), "FoodEstablishment");
  assert.equal(type("Moreira's Barbearia", "salao-de-beleza-barbearia"), "HairSalon");
  assert.equal(type("Novo", "segmento-novo"), "LocalBusiness");
});

test("structured data describes the store, its address in the mall and the breadcrumb", () => {
  const data = storeStructuredData({ store, segment: { name: "Gastronomia", slug: "alimentacao" }, contact, seo: DEFAULT_SEO_SETTINGS });
  const [business, breadcrumb] = data["@graph"] as Record<string, unknown>[];
  assert.equal(business["@type"], "FoodEstablishment");
  assert.equal(business.name, "MilkyMoo");
  assert.equal(business.url, "https://www.stopshop.com.br/lojas/milkymoo");
  assert.equal(business.telephone, "+5549998249554");
  assert.deepEqual(business.sameAs, ["https://instagram.com/milkymoo_stopshop"]);
  assert.equal((business.address as Record<string, string>).streetAddress, "Rodovia Antônio Heil, 635, Quiosque - Piso Térreo");
  assert.equal("openingHoursSpecification" in business, false);
  assert.deepEqual((breadcrumb.itemListElement as { item: string }[]).map((item) => new URL(item.item).pathname), ["/", "/lojas", "/segmentos/alimentacao", "/lojas/milkymoo"]);
  const broken = storeStructuredData({ store: { ...store, photo: "https://", instagram: null, phone: null, whatsapp: null }, contact, seo: DEFAULT_SEO_SETTINGS });
  for (const key of ["image", "logo", "telephone", "sameAs"]) assert.equal(key in broken["@graph"][0], false, key);
});

test("related stores rotate through the segment instead of repeating the first ones", () => {
  const segment = { name: "Jeans", slug: "jeans" };
  const stores = [1, 2, 3, 4, 5].map((id) => ({ id, segment: id === 5 ? "moda-feminina" : "jeans", categories: id === 5 ? ["Jeans"] : [] }));
  assert.deepEqual(relatedStores(stores[0], segment, stores).map((item) => item.id), [2, 3, 4]);
  assert.deepEqual(relatedStores(stores[3], segment, stores).map((item) => item.id), [5, 1, 2]);
  assert.deepEqual(relatedStores(stores[0], segment, [stores[0]]), []);
});

test("segments list the main one first and the floor is not repeated", () => {
  const segments = [{ slug: "jeans", name: "Jeans" }, { slug: "moda-feminina", name: "Moda Feminina" }, { slug: "calcados", name: "Calçados" }];
  assert.deepEqual(storeSegments({ segment: "moda-feminina", categories: ["Jeans"] }, segments).map((item) => item.slug), ["moda-feminina", "jeans"]);
  assert.equal(storeLocationLabel({ location: "Sala 14 - Piso Superior ", floor: "Superior " }), "Sala 14 - Piso Superior");
  assert.equal(storeLocationLabel({ location: "PRAÇA DE ALIMENTAÇÃO", floor: "Praça de Alimentação" }), "PRAÇA DE ALIMENTAÇÃO");
  assert.equal(storeLocationLabel({ location: "Loja 12", floor: "Térreo" }), "Loja 12 · Térreo");
});

test("phones and Instagram handles are normalized without confusing area code 55 with the country code", () => {
  assert.equal(phoneE164("47 99235-0712"), "+5547992350712");
  assert.equal(phoneE164("554732557000"), "+554732557000");
  assert.equal(phoneE164("(55) 9174-0065"), "+5555991740065");
  assert.equal(phoneE164("(47) 3255-7073"), "+554732557073");
  assert.equal(phoneE164("554791107925"), "+5547991107925");
  assert.equal(whatsappLink("(55) 9174-0065"), "https://wa.me/555591740065");
  assert.equal(whatsappLink("554732557000"), "https://wa.me/554732557000");
  assert.equal(phoneE164("3255-7000"), null);
  assert.equal(phoneE164(null), null);
  assert.equal(instagramLink("@loja"), "https://instagram.com/loja");
  assert.equal(instagramLink("https://www.instagram.com/loja"), "https://www.instagram.com/loja");
  assert.equal(instagramLink(""), null);
});
