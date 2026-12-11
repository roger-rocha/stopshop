interface SectionBackgroundProps {
  /** Caminho da imagem, ex.: "/images/sections/planeje.jpg".
   *  Se o arquivo não existir ainda, a seção apenas não recebe textura —
   *  nada quebra. Coloque os arquivos em public/images/sections/. */
  src: string;
}

// Camada de textura sutil atrás do conteúdo da seção. Fica bem discreta
// (8% de opacidade) só para complementar o fundo, sem atrapalhar a leitura.
// Exige que a <section> tenha `relative isolate`.
//
// Por enquanto public/images/sections/ está vazio, então o url() não é
// emitido: cada seção pedia um .jpg inexistente e gerava um 404. Para ativar
// as texturas, coloque os arquivos em public/images/sections/ e adicione o
// nome deles em `availableTextures` abaixo.
const availableTextures = new Set<string>([
  // "/images/sections/segmentos.jpg",
]);

export function SectionBackground({ src }: SectionBackgroundProps) {
  if (!availableTextures.has(src)) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-[0.08]"
      style={{ backgroundImage: `url('${src}')` }}
    />
  );
}
