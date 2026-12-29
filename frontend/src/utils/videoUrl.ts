/**
 * Extrai o FILE_ID de links de compartilhamento do Google Drive e converte para URL de embed (/preview).
 */
export function isGoogleDriveUrl(url?: string | null): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    return (
      parsed.hostname.includes('drive.google.com') ||
      parsed.hostname.includes('docs.google.com')
    );
  } catch {
    return false;
  }
}

export function extractGoogleDriveFileId(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const isDriveHost =
      parsed.hostname.includes('drive.google.com') ||
      parsed.hostname.includes('docs.google.com');

    if (!isDriveHost) return null;
    if (parsed.pathname.includes('/folders/')) return null;

    const pathMatch = parsed.pathname.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (pathMatch?.[1]) return pathMatch[1];

    const queryId = parsed.searchParams.get('id');
    if (queryId && /^[a-zA-Z0-9_-]+$/.test(queryId)) return queryId;

    return null;
  } catch {
    return null;
  }
}

export function getGoogleDriveEmbedUrl(url?: string | null): string | null {
  const fileId = extractGoogleDriveFileId(url);
  return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : null;
}

export function getGoogleDriveStreamUrl(url?: string | null): string | null {
  const fileId = extractGoogleDriveFileId(url);
  return fileId
    ? `https://drive.usercontent.google.com/download?id=${fileId}&export=download&confirm=t`
    : null;
}

export function getGoogleDriveThumbnailUrl(
  url?: string | null,
  width = 1000,
): string | null {
  const fileId = extractGoogleDriveFileId(url);
  return fileId ? `https://drive.google.com/thumbnail?id=${fileId}&sz=w${width}` : null;
}

export function getDirectVideoUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (isGoogleDriveUrl(trimmed)) {
    return getGoogleDriveStreamUrl(trimmed);
  }
  return trimmed;
}
