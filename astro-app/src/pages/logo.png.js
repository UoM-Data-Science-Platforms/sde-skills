import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

export function GET() {
  const logoPath = fileURLToPath(new URL('../../public/assets/images/logo.png', import.meta.url));
  const buffer = fs.readFileSync(logoPath);

  return new Response(buffer, {
    headers: {
      'Content-Type': 'image/png',
    },
  });
}
