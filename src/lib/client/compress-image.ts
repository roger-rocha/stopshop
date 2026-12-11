/**
 * Otimização de imagens no navegador, antes do envio ao Vercel Blob.
 *
 * Reduz a imagem para caber na medida máxima do campo (ver `imageSpecs`) e a
 * recodifica em WebP (ou JPEG). Em qualquer falha — navegador sem suporte,
 * arquivo que não decodifica, resultado maior — devolve o arquivo original,
 * então o envio nunca fica pior do que era sem a otimização.
 */

export interface PrepareImageOptions {
  maxWidth?: number;
  maxHeight?: number;
  /** Padrão: WebP, que mantém a transparência de PNGs (logos). */
  outputType?: "image/webp" | "image/jpeg";
  /** De 0 a 1. Padrão: 0,82. */
  quality?: number;
}

const DEFAULT_QUALITY = 0.82;

/** Tipos que o navegador decodifica e que vale a pena recodificar. GIF fica de fora (pode ser animado). */
const COMPRESSIBLE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

type Canvas = OffscreenCanvas | HTMLCanvasElement;

export async function prepareImageForUpload(file: File, options: PrepareImageOptions = {}): Promise<File> {
  try {
    if (typeof window === "undefined" || typeof createImageBitmap !== "function") return file;
    if (!COMPRESSIBLE_TYPES.has(file.type)) return file;
    if (await isAnimated(file)) return file;

    const outputType = options.outputType ?? "image/webp";
    const quality = options.quality ?? DEFAULT_QUALITY;

    // "from-image" aplica a rotação do EXIF (fotos de celular), igual ao que o navegador exibe.
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    let blob: Blob | null;
    let resized: boolean;
    try {
      const { width, height } = fitInside(bitmap.width, bitmap.height, options.maxWidth, options.maxHeight);
      resized = width !== bitmap.width || height !== bitmap.height;
      const canvas = drawScaled(bitmap, width, height, outputType === "image/jpeg");
      blob = await encode(canvas, outputType, quality);
    } finally {
      bitmap.close();
    }

    // Navegador sem encoder para o formato (ex.: Safari devolve PNG ao pedir WebP).
    if (!blob || blob.type !== outputType) return file;
    // Sem redução de medida, só compensa trocar o arquivo se ele ficar menor.
    if (!resized && blob.size >= file.size) return file;

    return new File([blob], renameWithExtension(file.name, outputType), {
      type: outputType,
      lastModified: Date.now(),
    });
  } catch {
    return file;
  }
}

/** Escala proporcional para caber em maxWidth × maxHeight, sem nunca ampliar. */
function fitInside(width: number, height: number, maxWidth?: number, maxHeight?: number) {
  const scale = Math.min(1, maxWidth ? maxWidth / width : 1, maxHeight ? maxHeight / height : 1);
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

function createCanvas(width: number, height: number): Canvas {
  if (typeof OffscreenCanvas !== "undefined") return new OffscreenCanvas(width, height);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function context2d(canvas: Canvas) {
  const ctx = canvas.getContext("2d") as OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D | null;
  if (!ctx) throw new Error("Canvas 2D indisponível.");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  return ctx;
}

/**
 * Desenha a imagem no tamanho final. Reduções grandes (ex.: foto de 6000 px para 1600 px)
 * são feitas pela metade a cada passo, o que evita serrilhado e perda de nitidez.
 */
function drawScaled(bitmap: ImageBitmap, width: number, height: number, opaque: boolean): Canvas {
  let source: CanvasImageSource = bitmap;
  let sourceWidth = bitmap.width;
  let sourceHeight = bitmap.height;

  while (sourceWidth / 2 >= width * 1.01 && sourceHeight / 2 >= height * 1.01) {
    const stepWidth = Math.round(sourceWidth / 2);
    const stepHeight = Math.round(sourceHeight / 2);
    const step = createCanvas(stepWidth, stepHeight);
    context2d(step).drawImage(source, 0, 0, stepWidth, stepHeight);
    source = step;
    sourceWidth = stepWidth;
    sourceHeight = stepHeight;
  }

  const canvas = createCanvas(width, height);
  const ctx = context2d(canvas);
  if (opaque) {
    // JPEG não tem transparência: fundo branco no lugar do preto padrão.
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(source, 0, 0, width, height);
  return canvas;
}

function encode(canvas: Canvas, type: string, quality: number): Promise<Blob | null> {
  if ("convertToBlob" in canvas) return canvas.convertToBlob({ type, quality });
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

function renameWithExtension(name: string, type: string) {
  const extension = type === "image/jpeg" ? "jpg" : "webp";
  const base = name.replace(/\.[^./\\]+$/, "").trim() || "imagem";
  return `${base}.${extension}`;
}

/**
 * Detecta WebP, PNG (APNG) e AVIF animados lendo só o cabeçalho do arquivo.
 * Recodificar no canvas guardaria apenas o primeiro quadro.
 */
async function isAnimated(file: File): Promise<boolean> {
  const head = new Uint8Array(await file.slice(0, 64 * 1024).arrayBuffer());
  // latin1 mapeia cada byte para um caractere, então os índices batem com os do arquivo.
  const text = new TextDecoder("latin1").decode(head);
  const ascii = (start: number, length: number) => text.slice(start, start + length);

  if (file.type === "image/webp") {
    // RIFF....WEBPVP8X + flags: o bit 0x02 indica animação.
    return ascii(12, 4) === "VP8X" && (head[20] & 0x02) !== 0;
  }
  if (file.type === "image/png") {
    // APNG declara o chunk "acTL" antes do primeiro "IDAT".
    const actl = text.indexOf("acTL");
    const idat = text.indexOf("IDAT");
    return actl !== -1 && (idat === -1 || actl < idat);
  }
  if (file.type === "image/avif") {
    // Sequências AVIF usam a marca "avis" no box ftyp.
    return ascii(4, 4) === "ftyp" && ascii(8, 56).includes("avis");
  }
  return false;
}
