export type TextChunk = {
  chunk_index: number;
  content: string;
  token_count: number;
};

type ChunkOptions = {
  maxCharacters?: number;
  overlapCharacters?: number;
};

const DEFAULT_MAX_CHARACTERS = 6000;
const DEFAULT_OVERLAP_CHARACTERS = 800;

function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

function findBreakPoint(text: string, limit: number): number {
  const minimum = Math.floor(limit * 0.7);

  const separators = [
    "\n\n",
    "\n",
    ". ",
    "? ",
    "! ",
    "; ",
    ", ",
    " ",
  ];

  for (const separator of separators) {
    const position = text.lastIndexOf(separator, limit);

    if (position >= minimum) {
      return position + separator.length;
    }
  }

  return limit;
}

export function chunkText(
  input: string,
  options: ChunkOptions = {}
): TextChunk[] {
  const maxCharacters =
    options.maxCharacters ?? DEFAULT_MAX_CHARACTERS;

  const overlapCharacters =
    options.overlapCharacters ?? DEFAULT_OVERLAP_CHARACTERS;

  if (!Number.isInteger(maxCharacters) || maxCharacters < 100) {
    throw new Error("maxCharacters must be an integer of at least 100.");
  }

  if (
    !Number.isInteger(overlapCharacters) ||
    overlapCharacters < 0 ||
    overlapCharacters >= maxCharacters
  ) {
    throw new Error(
      "overlapCharacters must be non-negative and smaller than maxCharacters."
    );
  }

  const normalizedText = input
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  if (!normalizedText) {
    return [];
  }

  const chunks: TextChunk[] = [];
  let start = 0;

  while (start < normalizedText.length) {
    const remaining = normalizedText.slice(start);

    let end: number;

    if (remaining.length <= maxCharacters) {
      end = normalizedText.length;
    } else {
      end = start + findBreakPoint(remaining, maxCharacters);
    }

    const content = normalizedText
      .slice(start, end)
      .trim();

    if (content) {
      chunks.push({
        chunk_index: chunks.length,
        content,
        token_count: estimateTokens(content),
      });
    }

    if (end >= normalizedText.length) {
      break;
    }

    const nextStart = Math.max(
      start + 1,
      end - overlapCharacters
    );

    start = nextStart;
  }

  return chunks;
}