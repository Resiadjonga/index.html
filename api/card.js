import { list } from '@vercel/blob';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).send('Method not allowed');
  }

  const id = typeof req.query?.id === 'string' ? req.query.id : '';
  if (!/^[a-zA-Z0-9-]{12,80}$/.test(id)) {
    return res.status(400).send('Invalid card id');
  }

  try {
    const pathname = `cards/${id}.pdf`;
    const { blobs } = await list({ prefix: pathname, limit: 10 });
    const pdf = blobs.find((blob) => blob.pathname === pathname);
    if (!pdf) return res.status(404).send('PDF not ready');

    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Location', pdf.url);
    return res.status(302).end();
  } catch (error) {
    console.error('PDF lookup failed:', error);
    return res.status(500).send('Unable to open PDF');
  }
}
