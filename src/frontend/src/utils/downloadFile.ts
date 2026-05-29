/**
 * Download a file from URL with the original filename.
 * Uses fetch → blob → object URL → anchor click → revoke.
 * User receives file with correct name and extension.
 */
export async function downloadFile(
  url: string,
  filename: string,
): Promise<void> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Download gagal: ${response.statusText}`);
  }
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = filename;
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  // Revoke after short delay to ensure download starts
  setTimeout(() => URL.revokeObjectURL(objectUrl), 5000);
}
