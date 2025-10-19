import { createInvoicePdf } from '../../utils/invoice'
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const invoice = req.body
  const out = `/tmp/invoice-${Date.now()}.pdf`
  await createInvoicePdf(invoice, out)
  res.json({ ok: true, path: out })
}
