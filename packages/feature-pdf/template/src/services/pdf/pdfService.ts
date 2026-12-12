import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';

export interface PrintOptions {
  html: string;
  width?: number;
  height?: number;
}

export interface ShareOptions {
  mimeType?: string;
  dialogTitle?: string;
  UTI?: string;
}

/**
 * Send an HTML string directly to a connected printer or print dialog.
 */
export async function printHtml(html: string): Promise<void> {
  await Print.printAsync({ html });
}

/**
 * Generate a PDF file from an HTML string and return its local file URI.
 */
export async function generatePdfFromHtml(
  html: string,
  options?: { width?: number; height?: number },
): Promise<string> {
  const result = await Print.printToFileAsync({
    html,
    width: options?.width,
    height: options?.height,
  });
  return result.uri;
}

/**
 * Open the native system share sheet for a file at `fileUri`.
 */
export async function shareFile(
  fileUri: string,
  options?: ShareOptions,
): Promise<void> {
  const isAvailable = await Sharing.isAvailableAsync();
  if (!isAvailable) {
    throw new Error('Sharing is not available on this device');
  }

  await Sharing.shareAsync(fileUri, {
    mimeType: options?.mimeType,
    dialogTitle: options?.dialogTitle,
    UTI: options?.UTI,
  });
}

/**
 * Capture a rendered React Native view ref as an image, render to PDF, and share.
 */
export async function captureViewAndShare(
  viewRef: { current: unknown },
  options?: { dialogTitle?: string },
): Promise<void> {
  const imageUri = await captureRef(viewRef, {
    format: 'png',
    quality: 0.9,
  });

  const html = `
    <html>
      <body style="margin:0;padding:0;display:flex;justify-content:center;align-items:center;">
        <img src="${imageUri}" style="width:100%;height:auto;" />
      </body>
    </html>
  `;

  const pdfUri = await generatePdfFromHtml(html);
  await shareFile(pdfUri, {
    mimeType: 'application/pdf',
    dialogTitle: options?.dialogTitle ?? 'Share PDF',
  });
}
