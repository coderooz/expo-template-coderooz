# @coderooz/feature-pdf

PDF generation, view capture, printing, and sharing for Coderooz Expo applications.

## Provides
- `pdfService`: Print HTML, render PDF to file, capture views as images, and share via system share sheets.

## Dependencies
- `expo-print`
- `expo-sharing`
- `react-native-view-shot`

## Usage
```typescript
import { printHtml, generatePdfFromHtml, shareFile } from '@/services/pdf/pdfService';

// Direct printing
await printHtml('<h1>Invoice #123</h1><p>Total: $100</p>');

// Generate and share
const pdfUri = await generatePdfFromHtml('<h1>Receipt</h1>');
await shareFile(pdfUri, { dialogTitle: 'Share your receipt' });
```
