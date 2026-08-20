import { File, Directory, Paths } from "expo-file-system";
import { api } from "./client";
import { UploadOptions } from "./types";

/**
 * Upload a local file as `multipart/form-data`.
 *
 * ```ts
 * const result = await uploadFile<{ url: string }>("/upload", {
 *   uri: "file:///.../photo.jpg",
 *   name: "photo.jpg",
 *   mimeType: "image/jpeg",
 * });
 * ```
 */
export async function uploadFile<T = unknown>(
  endpoint: string,
  file: UploadOptions,
  options: {
    field?: string;
    extraFields?: Record<string, string>;
    signal?: AbortSignal;
  } = {},
): Promise<T> {
  const formData = new FormData();
  formData.append(options.field ?? "file", {
    uri: file.uri,
    name: file.name ?? file.uri.split("/").pop() ?? "file",
    type: file.mimeType ?? "application/octet-stream",
  } as unknown as Blob);

  for (const [key, value] of Object.entries(options.extraFields ?? {})) {
    formData.append(key, value);
  }

  return api.postForm<T>(endpoint, formData, { signal: options.signal });
}

export interface DownloadResult {
  /** Local `file://` URI of the downloaded file. */
  uri: string;
  /** Absolute path to the file on disk. */
  path: string;
}

/**
 * Download a file into the app cache directory.
 *
 * ```ts
 * const { uri } = await downloadFile("https://example.com/report.pdf");
 * ```
 */
export async function downloadFile(
  url: string,
  directoryName = "downloads",
): Promise<DownloadResult> {
  const directory = new Directory(Paths.cache, directoryName);
  directory.create();
  const file = await File.downloadFileAsync(url, directory);
  return {
    uri: file.uri,
    path: file.uri.replace("file://", ""),
  };
}
