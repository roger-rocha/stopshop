/**
 * Old site IDs resolved from archived copies (Wayback Machine) of /loja/{id}
 * and /lojas/categoria/{id}. Stores still open go to the directory filtered by
 * name; closed stores go to the segment of their old category. IDs not listed
 * fall back to /lojas in legacy-redirects.ts.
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
  "87": "/lojas?q=Fortman", // Fortman
  "88": "/lojas?q=Sono+Leve", // Sono Leve
  "90": "/lojas?q=plus+size", // A Gata Comeu (fechada)
  "94": "/segmentos/jeans", // Loop Jeans (fechada)
  "95": "/lojas?q=Konako", // Konako
  "96": "/lojas?q=Camisaria+Milani", // Camisaria Milani
  "99": "/lojas?q=Acesso+Final", // Acesso Final
  "100": "/lojas?q=Cacau+Show", // Cacau Show
  "103": "/lojas?q=Carol+Costa", // Carol Costa
  "104": "/lojas?q=Cardium", // Cardium
  "105": "/lojas?q=Refinalle", // Refinalle
  "107": "/lojas?q=Baby%26H+Store", // Baby&h Store → Baby&H Store
  "108": "/lojas?q=Essencial+Bijoux", // Essencial Bijoux
  "109": "/segmentos/moda-feminina", // Spasso (fechada)
  "110": "/lojas?q=Moon", // Moon
  "114": "/lojas?q=Ecolife+Jeans", // Ecolife Jeans
  "115": "/segmentos/moda-infantil", // Marisol (fechada)
  "116": "/lojas?q=Dahui+%28havana+Jack%29", // Dahui (havana Jack)
  "117": "/segmentos/moda-feminina", // Tok Final (fechada)
  "118": "/segmentos/moda-masculina", // Colisão - Boo.positive (fechada)
  "122": "/segmentos/moda-feminina", // Cosh Jeans (fechada)
  "124": "/lojas?q=Mar+Adentro", // Mar Adentro
  "125": "/segmentos/moda-feminina", // Fabrindia (fechada)
  "128": "/lojas?q=Manno+Baloko", // Manno Baloko
  "129": "/lojas?q=Babymee", // Babymee
  "130": "/lojas?q=NP+Fashion", // Np Fashion → NP Fashion
  "132": "/segmentos/acessorios", // Meias Larsen (fechada)
  "133": "/segmentos/acessorios", // G-julio Semi-jóias (fechada)
  "134": "/segmentos/moda-feminina", // Allpi'n (fechada)
  "137": "/lojas?q=Outlet+Ana+Rosa", // Ana Rosa → Outlet Ana Rosa
  "138": "/lojas?q=Tharog", // Tharog
  "141": "/segmentos/moda-masculina", // Dalservi (fechada)
  "142": "/segmentos/moda-feminina", // Néky Jeans (fechada)
  "145": "/lojas?q=Lunender", // Lunender
  "147": "/segmentos/acessorios", // Kelly´f Acessórios (fechada)
  "148": "/lojas?q=Pic+Nic", // Pic Nic
  "149": "/lojas?q=Cotton+%26+Cotton", // Cotton & Cotton
  "151": "/segmentos/moda-infantil", // Elian (fechada)
  "153": "/segmentos/moda-feminina", // Encantos (fechada)
  "154": "/lojas?q=Fan+Prust", // Fan Prust
  "155": "/segmentos/moda-feminina", // Fine Collection (fechada)
  "156": "/segmentos/moda-feminina", // Fine Bazar (fechada)
  "159": "/lojas?q=Jab%C3%B4", // JABÔ MODAS → Jabô
  "162": "/segmentos/moda-feminina", // Kamellin (fechada)
  "163": "/lojas?q=Kaek%C3%B3s+Jeans", // Kaekós Jeans
  "164": "/segmentos/moda-feminina", // Kazullo/chuá (fechada)
  "167": "/lojas?q=Mkz+Quiosque+De+Acessorios", // Mkz Quiosque De Acessorios
  "168": "/segmentos/moda-feminina", // Monatega (fechada)
  "170": "/lojas?q=Pano+Velho", // Pano Velho
  "173": "/segmentos/moda-feminina", // Spablo´s (fechada)
  "174": "/lojas?q=Sufatex", // Sufatex
  "175": "/lojas?q=Look+Da+Crian%C3%A7a", // Look Da Criança
  "176": "/lojas?q=Thuany", // Thuany
  "177": "/lojas?q=Toda+Diva", // Toda Diva
  "178": "/lojas?q=Vaneg", // Vaneg
  "179": "/segmentos/calcados", // Wj Acessórios (fechada)
  "180": "/lojas?q=Neo+Vida+Cl%C3%ADnica+Odontol%C3%B3gica", // Neo Vida Clínica Odontológica
  "183": "/segmentos/servicos", // Unimed (fechada)
  "185": "/segmentos/alimentacao", // Café Riffel (fechada)
  "186": "/segmentos/alimentacao", // Kero + Pipoca (fechada)
  "188": "/lojas?q=Subway", // Subway
  "189": "/segmentos/alimentacao", // Café Tião Lanches (fechada)
  "191": "/lojas?q=Mis+Amores", // Mis Amores
  "193": "/lojas?q=Mensageiro+Dos+Sonhos", // Mensageiro Dos Sonhos
  "194": "/segmentos/moda-infantil", // Nino´s For Kids (fechada)
  "195": "/lojas?q=Farm%C3%A1cia+Farmazul", // Farmácia Farmazul
  "198": "/lojas?q=Travessuras", // Travessuras
  "202": "/segmentos/acessorios", // Hr Bonés (fechada)
  "203": "/segmentos/moda-infantil", // Malukão Da Moda Kids (fechada)
  "208": "/lojas?q=Bilitex", // Bilitex
  "212": "/lojas?q=Jab%C3%B4", // Jabô
  "215": "/lojas?q=Banka+Panka", // Banka Panka
  "216": "/segmentos/moda-infantil", // Ma Kids (fechada)
  "222": "/segmentos/moda-feminina", // Maria Clara Store (fechada)
  "225": "/segmentos/alimentacao", // Degustus Café (fechada)
  "229": "/lojas?q=Toque+de+Luxo", // Toque De Luxo → Toque de Luxo
  "231": "/lojas?q=Ocre", // Ocre
  "235": "/segmentos/servicos", // Viviane Silva Salão De Beleza (fechada)
  "239": "/segmentos/moda-feminina", // Exotic Star (fechada)
  "240": "/segmentos/moda-feminina", // Le Rose (fechada)
  "241": "/segmentos/moda-feminina", // Casual Jeans (fechada)
  "242": "/lojas?q=Magia+Mix", // Magia Mix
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
  "265": "/lojas?q=Restaurante+Degustu%E2%80%99s", // Restaurante Degustu’s
  "267": "/lojas?q=McDonald%27s", // Mcdonald's → McDonald's
  "270": "/lojas?q=Consci%C3%AAncia+Jeans", // Consciência Jeans
  "271": "/segmentos/calcados", // 03 Marias (fechada)
  "273": "/segmentos/jeans", // Bumerang (fechada)
  "274": "/segmentos/moda-feminina", // Lara Fashion (fechada)
  "275": "/segmentos/moda-fitness", // Stilo Top Line (fechada)
  "276": "/lojas?q=Velluto", // Velluto
  "284": "/lojas?q=Outlet+Ana+Rosa", // Outlet Ana Rosa
  "285": "/lojas?q=Sono+Leve", // Sono Leve
  "286": "/lojas?q=Restaurante+Fulldanin", // Restaurante Fulldanin
  "287": "/segmentos/moda-masculina", // Sholmen (fechada)
  "289": "/lojas?q=lingerie", // Alfa Lingerie (fechada)
  "291": "/segmentos/moda-feminina", // Kavila (fechada)
  "293": "/segmentos/moda-feminina", // Luxo Urbano (fechada)
  "294": "/segmentos/moda-feminina", // Matesa Store (fechada)
  "296": "/lojas?q=Serinah", // Serinah
  "297": "/segmentos/moda-fitness", // Breed Fit (fechada)
  "299": "/lojas?q=Linda+Lu", // Linda Lu
  "300": "/lojas?q=Efat%C3%A1", // Efatá
  "301": "/lojas?q=Maril%C3%BA", // Marilú
  "302": "/segmentos/moda-feminina", // Averzzy (fechada)
  "303": "/lojas?q=lingerie", // Allan Malhas (fechada)
  "304": "/segmentos/moda-infantil", // Soft Bonni (fechada)
  "305": "/lojas?q=Ciafox", // Ciafox
  "306": "/lojas?q=Efat%C3%A1+Plus", // Efatá Plus
  "307": "/segmentos/moda-infantil", // Goldboss (fechada)
  "308": "/segmentos/cama-mesa-banho", // Berti (fechada)
  "309": "/segmentos/alimentacao", // Café Sayure (fechada)
  "310": "/lojas?q=Moon", // Moon
  "311": "/lojas?q=gestante", // Miss Barriga (fechada)
  "312": "/segmentos/alimentacao", // Zemil Farah Esfiharia (fechada)
  "313": "/segmentos/moda-infantil", // Lady Bug (fechada)
  "316": "/lojas?q=Heinz+Willrich+Laborat%C3%B3rios", // Heinz Willrich Laboratórios
  "317": "/lojas?q=Donna+Caf%C3%A9", // Donna Café
  "318": "/lojas?q=Olho+D%27%C3%81gua", // Olho D'água → Olho D'Água
  "319": "/segmentos/moda-feminina", // Vest Prado (fechada)
  "321": "/lojas?q=Giulia+Bardo", // Giulia Bardo
  "325": "/segmentos/cama-mesa-banho", // Ocah (fechada)
  "326": "/lojas?q=Luzzoo+Masculino", // Luzzoo → Luzzoo Masculino
  "327": "/lojas?q=Abelli", // Abelli
  "328": "/segmentos/moda-feminina", // Laleska (fechada)
};
