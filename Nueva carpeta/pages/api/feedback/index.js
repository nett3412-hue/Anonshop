
import prisma from '../../../lib/prisma';
export default async function handler(req, res) {
  if (req.method === 'GET') {
    const items = await (await import('../../../lib/prisma')).default.feedback.findMany({ orderBy: { createdAt: 'desc' } }).catch(()=>[]);
    res.json(items || []);
  } else res.status(405).end();
}
