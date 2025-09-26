
import prisma from '../../lib/prisma';
import { sendAdminNotification } from '../../lib/mailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { nickname, email } = req.body;
  if (!nickname || !email) return res.status(400).json({ error: 'Faltan datos' });
  const user = await prisma.userAnon.create({ data: { nickname, email } });
  await sendAdminNotification('Nuevo registro anónimo', `Nickname: ${nickname}\nEmail: ${email}`);
  res.status(201).json({ ok: true, user });
}
