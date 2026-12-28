type DavoraEntry = {
  name: string;
  kind: "directory" | "file";
  createdAt: string;
  modifiedAt: string;
  contentUrl: string | null;
};

type DavoraEntriesResponse = {
  items: DavoraEntry[];
  nextCursor: string | null;
};

const DAVORA_CACHE_SECONDS = 300;

const entriesUrl = new URL(
  process.env.BLOG_ENTRIES_URL?.trim() ||
    "https://davora.ryanzeng.xyz/api/v1/public/files/674ae126-499c-47a9-b80e-871584f0e40e/entries",
);

function isEntry(value: unknown): value is DavoraEntry {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.name === "string" &&
    (item.kind === "directory" || item.kind === "file") &&
    typeof item.createdAt === "string" &&
    typeof item.modifiedAt === "string" &&
    (item.contentUrl === null || typeof item.contentUrl === "string")
  );
}

async function fetchEntries(url: URL): Promise<DavoraEntriesResponse> {
  const response = await fetch(url, {
    next: { revalidate: DAVORA_CACHE_SECONDS },
  });
  if (!response.ok)
    throw new Error(`Davora entries returned ${response.status}`);
  const data: unknown = await response.json();
  if (
    !data ||
    typeof data !== "object" ||
    !("items" in data) ||
    !Array.isArray(data.items) ||
    !data.items.every(isEntry) ||
    !("nextCursor" in data) ||
    (data.nextCursor !== null && typeof data.nextCursor !== "string")
  )
    throw new Error("Invalid Davora directory response");
  return { items: data.items, nextCursor: data.nextCursor };
}

export async function fetchDavoraEntries(): Promise<DavoraEntry[]> {
  const url = new URL(entriesUrl);
  const cursors = new Set<string>();
  const entries: DavoraEntry[] = [];
  while (true) {
    const { items, nextCursor } = await fetchEntries(url);
    for (const item of items) {
      entries.push({
        ...item,
        contentUrl: item.contentUrl
          ? resolveContentUrl(item.contentUrl).href
          : null,
      });
    }
    if (!nextCursor) return entries;
    if (cursors.has(nextCursor)) throw new Error("Repeated Davora cursor");
    cursors.add(nextCursor);
    url.searchParams.set("cursor", nextCursor);
  }
}

function resolveContentUrl(contentUrl: string): URL {
  const url = new URL(contentUrl, entriesUrl);
  if (url.origin !== entriesUrl.origin)
    throw new Error("Unexpected Davora content origin");
  return url;
}

export async function fetchDavoraContent(
  contentUrl: string,
): Promise<string | null> {
  const url = resolveContentUrl(contentUrl);
  const response = await fetch(url, {
    next: { revalidate: DAVORA_CACHE_SECONDS },
  });
  if (response.status === 404) return null;
  if (!response.ok)
    throw new Error(`Davora content returned ${response.status}`);
  return response.text();
}
