import { put } from '@vercel/blob';
import { PDFDocument } from 'pdf-lib';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const coverPath = fileURLToPath(new URL('../qr-cover.png', import.meta.url));

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { id, front } = req.body ?? {};
    if (typeof id !== 'string' || !/^[a-zA-Z0-9-]{12,80}$/.test(id)) {
      return res.status(400).json({ error: 'Invalid card id' });
    }
    if (typeof front !== 'string' || !/^data:image\/png;base64,/.test(front)) {
      return res.status(400).json({ error: 'Missing card image' });
    }

    const frontBytes = Buffer.from(front.slice(front.indexOf(',') + 1), 'base64');
    if (!frontBytes.length || frontBytes.length > 3_200_000) {
      return res.status(413).json({ error: 'Card image is too large' });
    }

    const pdf = await PDFDocument.create();
    const coverPng = await readFile(coverPath);
    const cover = await pdf.embedPng(coverPng);
    const page1 = pdf.addPage([595.28, 841.89]);
    page1.drawImage(cover, { x: 0, y: 0, width: 595.28, height: 841.89 });

    const card = await pdf.embedPng(frontBytes);
    const page2 = pdf.addPage([595.28, 841.89]);
    const cardHeight = 389;
    const cardWidth = card.width * cardHeight / card.height;
    page2.drawImage(card, {
      x: (595.28 - cardWidth) / 2,
      y: 54,
      width: cardWidth,
      height: cardHeight,
    });

    const bytes = await pdf.save();
    const blob = await put(`cards/${id}.pdf`, bytes, {
      access: 'public',
      contentType: 'application/pdf',
      allowOverwrite: true,
      addRandomSuffix: false,
      cacheControlMaxAge: 60,
    });

    return res.status(200).json({ url: blob.url });
  } catch (error) {
    console.error('PDF publication failed:', error);
    return res.status(500).json({ error: 'PDF publication failed' });
  }
}
