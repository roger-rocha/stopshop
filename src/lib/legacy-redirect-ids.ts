/**
 * Old site IDs resolved from archived copies (Wayback Machine) of /loja/{id}
 * and /lojas/categoria/{id}. Stores still open go to their own page (by
 * current slug); closed stores go to the segment of their old category. IDs not
 * listed fall back to /lojas in legacy-redirects.ts. When a listed store closes
 * or changes slug in the admin, update its destination here; until then its page
 * sends visitors to /lojas.
 */
export const LEGACY_CATEGORY_SEGMENTS: Record<string, string> = {
  "1": "/segmentos/moda-feminina", // Moda Feminina
  "2": "/segmentos/moda-masculina", // Moda Masculina
  "3": "/segmentos/jeans", // Jeans
  "5": "/lojas?q=plus+size", // Moda Plus Size
  "7": "/segmentos/acessorios", // Acessórios e Bolsas
  "9": "/segmentos/moda-infantil", // Infantil
  "11": "/lojas?q=lingerie", // Lingerie
  "18": "/segmentos/moda-fitness", // Fitness
  "21": "/lojas?q=pijama", // Pijamas
  "23": "/segmentos/alimentacao", // Alimentação
  "24": "/segmentos/calcados", // Calçados
  "25": "/segmentos/servicos", // Serviços
  "27": "/segmentos/cama-mesa-banho", // Cama, mesa e banho
  "29": "/lojas", // Eletrônicos
  "33": "/segmentos/moda-praia", // Moda Praia
  "37": "/lojas?q=gestante", // Moda Gestante
};

export const LEGACY_STORE_DESTINATIONS: Record<string, string> = {
  "87": "/lojas/fortman", // Fortman
  "88": "/lojas/sono-leve", // Sono Leve
  "90": "/lojas?q=plus+size", // A Gata Comeu (fechada)
  "94": "/segmentos/jeans", // Loop Jeans (fechada)
  "95": "/lojas/konako", // Konako
  "96": "/lojas/camisaria-milani", // Camisaria Milani
  "99": "/lojas/acesso-final", // Acesso Final
  "100": "/lojas/cacau-show", // Cacau Show
  "103": "/lojas/carol-costa", // Carol Costa
  "104": "/lojas/cardium", // Cardium
  "105": "/lojas/refinalle", // Refinalle
  "107": "/lojas/baby-h-store", // Baby&h Store → Baby&H Store
  "108": "/lojas/essencial-bijoux", // Essencial Bijoux
  "109": "/segmentos/moda-feminina", // Spasso (fechada)
  "110": "/lojas/moon", // Moon
  "114": "/lojas/ecolife-jeans", // Ecolife Jeans
  "115": "/segmentos/moda-infantil", // Marisol (fechada)
  "116": "/lojas/dahui-havana-jack", // Dahui (havana Jack)
  "117": "/segmentos/moda-feminina", // Tok Final (fechada)
  "118": "/segmentos/moda-masculina", // Colisão - Boo.positive (fechada)
  "122": "/segmentos/moda-feminina", // Cosh Jeans (fechada)
  "124": "/lojas/mar-a-dentro", // Mar Adentro
  "125": "/segmentos/moda-feminina", // Fabrindia (fechada)
  "128": "/lojas/manno-baloko", // Manno Baloko
  "129": "/lojas/babymee", // Babymee
  "130": "/lojas/np-fashion", // Np Fashion → NP Fashion
  "132": "/segmentos/acessorios", // Meias Larsen (fechada)
  "133": "/segmentos/acessorios", // G-julio Semi-jóias (fechada)
  "134": "/segmentos/moda-feminina", // Allpi'n (fechada)
  "137": "/lojas/outlet-ana-rosa", // Ana Rosa → Outlet Ana Rosa
  "138": "/lojas/tharog", // Tharog
  "141": "/segmentos/moda-masculina", // Dalservi (fechada)
  "142": "/segmentos/moda-feminina", // Néky Jeans (fechada)
  "145": "/lojas/lunender", // Lunender
  "147": "/segmentos/acessorios", // Kelly´f Acessórios (fechada)
  "148": "/lojas/pic-nic", // Pic Nic
  "149": "/lojas/cotton-cotton", // Cotton & Cotton
  "151": "/segmentos/moda-infantil", // Elian (fechada)
  "153": "/segmentos/moda-feminina", // Encantos (fechada)
  "154": "/lojas/fan-prust", // Fan Prust
  "155": "/segmentos/moda-feminina", // Fine Collection (fechada)
  "156": "/segmentos/moda-feminina", // Fine Bazar (fechada)
  "159": "/lojas/jabo", // JABÔ MODAS → Jabô
  "162": "/segmentos/moda-feminina", // Kamellin (fechada)
  "163": "/lojas/kaekos-jeans", // Kaekós Jeans
  "164": "/segmentos/moda-feminina", // Kazullo/chuá (fechada)
  "167": "/lojas/mkz-quiosque-de-acessorios", // Mkz Quiosque De Acessorios
  "168": "/segmentos/moda-feminina", // Monatega (fechada)
  "170": "/lojas/pano-velho", // Pano Velho
  "173": "/segmentos/moda-feminina", // Spablo´s (fechada)
  "174": "/lojas/sufatex", // Sufatex
  "175": "/lojas/look-da-crianca", // Look Da Criança
  "176": "/lojas/thuany", // Thuany
  "177": "/lojas/toda-diva", // Toda Diva
  "178": "/lojas/vaneg", // Vaneg
  "179": "/segmentos/calcados", // Wj Acessórios (fechada)
  "180": "/lojas/neo-vida-clinica-odontologica", // Neo Vida Clínica Odontológica
  "183": "/segmentos/servicos", // Unimed (fechada)
  "185": "/segmentos/alimentacao", // Café Riffel (fechada)
  "186": "/segmentos/alimentacao", // Kero + Pipoca (fechada)
  "188": "/lojas/subway", // Subway
  "189": "/segmentos/alimentacao", // Café Tião Lanches (fechada)
  "191": "/lojas/mis-amores", // Mis Amores
  "193": "/lojas/mensageiro-dos-sonhos", // Mensageiro Dos Sonhos
  "194": "/segmentos/moda-infantil", // Nino´s For Kids (fechada)
  "195": "/lojas/farmacia-farmazul", // Farmácia Farmazul
  "198": "/lojas/travessuras", // Travessuras
  "202": "/segmentos/acessorios", // Hr Bonés (fechada)
  "203": "/segmentos/moda-infantil", // Malukão Da Moda Kids (fechada)
  "208": "/lojas/bilitex", // Bilitex
  "212": "/lojas/jabo", // Jabô
  "215": "/lojas/banka-panka", // Banka Panka
  "216": "/segmentos/moda-infantil", // Ma Kids (fechada)
  "222": "/segmentos/moda-feminina", // Maria Clara Store (fechada)
  "225": "/segmentos/alimentacao", // Degustus Café (fechada)
  "229": "/lojas/toque-de-luxo", // Toque De Luxo → Toque de Luxo
  "231": "/lojas/ocre", // Ocre
  "235": "/segmentos/servicos", // Viviane Silva Salão De Beleza (fechada)
  "239": "/segmentos/moda-feminina", // Exotic Star (fechada)
  "240": "/segmentos/moda-feminina", // Le Rose (fechada)
  "241": "/segmentos/moda-feminina", // Casual Jeans (fechada)
  "242": "/lojas/magia-mix", // Magia Mix
  "244": "/segmentos/servicos", // Oficina De Costura (fechada)
  "246": "/lojas?q=pijama", // Dalx (fechada)
  "247": "/segmentos/moda-feminina", // Vício Feminino (fechada)
  "248": "/segmentos/moda-feminina", // Madame (fechada)
  "249": "/segmentos/moda-feminina", // Laus.co (fechada)
  "251": "/segmentos/servicos", // World Tech (fechada)
  "255": "/segmentos/moda-infantil", // Nick Tóia (fechada)
  "258": "/segmentos/moda-feminina", // Anne Severa (fechada)
  "259": "/segmentos/moda-feminina", // Km Modas (fechada)
  "260": "/segmentos/moda-praia", // Reccorpus Praia E Fitness (fechada)
  "263": "/segmentos/alimentacao", // Pizzum (fechada)
  "264": "/segmentos/servicos", // M&f Viagens E Turismo (fechada)
  "265": "/lojas/restaurante-degustus", // Restaurante Degustu’s
  "267": "/lojas/mcdonald-s", // Mcdonald's → McDonald's
  "270": "/lojas/consciencia-jeans", // Consciência Jeans
  "271": "/segmentos/calcados", // 03 Marias (fechada)
  "273": "/segmentos/jeans", // Bumerang (fechada)
  "274": "/segmentos/moda-feminina", // Lara Fashion (fechada)
  "275": "/segmentos/moda-fitness", // Stilo Top Line (fechada)
  "276": "/lojas/velluto", // Velluto
  "284": "/lojas/outlet-ana-rosa", // Outlet Ana Rosa
  "285": "/lojas/sono-leve", // Sono Leve
  "286": "/lojas/restaurante-fulldanin", // Restaurante Fulldanin
  "287": "/segmentos/moda-masculina", // Sholmen (fechada)
  "289": "/lojas?q=lingerie", // Alfa Lingerie (fechada)
  "291": "/segmentos/moda-feminina", // Kavila (fechada)
  "293": "/segmentos/moda-feminina", // Luxo Urbano (fechada)
  "294": "/segmentos/moda-feminina", // Matesa Store (fechada)
  "296": "/lojas/serinah", // Serinah
  "297": "/segmentos/moda-fitness", // Breed Fit (fechada)
  "299": "/lojas/linda-lu", // Linda Lu
  "300": "/lojas/efata", // Efatá
  "301": "/lojas/marilu", // Marilú
  "302": "/segmentos/moda-feminina", // Averzzy (fechada)
  "303": "/lojas?q=lingerie", // Allan Malhas (fechada)
  "304": "/segmentos/moda-infantil", // Soft Bonni (fechada)
  "305": "/lojas/ciafox", // Ciafox
  "306": "/lojas/efata-plus", // Efatá Plus
  "307": "/segmentos/moda-infantil", // Goldboss (fechada)
  "308": "/segmentos/cama-mesa-banho", // Berti (fechada)
  "309": "/segmentos/alimentacao", // Café Sayure (fechada)
  "310": "/lojas/moon", // Moon
  "311": "/lojas?q=gestante", // Miss Barriga (fechada)
  "312": "/segmentos/alimentacao", // Zemil Farah Esfiharia (fechada)
  "313": "/segmentos/moda-infantil", // Lady Bug (fechada)
  "316": "/lojas/heinz-willrich-laboratorios", // Heinz Willrich Laboratórios
  "317": "/lojas/donna-cafe", // Donna Café
  "318": "/lojas/olho-d-agua", // Olho D'água → Olho D'Água
  "319": "/segmentos/moda-feminina", // Vest Prado (fechada)
  "321": "/lojas/giulia-bardo", // Giulia Bardo
  "325": "/segmentos/cama-mesa-banho", // Ocah (fechada)
  "326": "/lojas/luzzoo-masculino", // Luzzoo → Luzzoo Masculino
  "327": "/lojas/abelli", // Abelli
  "328": "/segmentos/moda-feminina", // Laleska (fechada)
};
