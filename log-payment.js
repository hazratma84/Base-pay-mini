// Simple logger — in production use a DB
import fs from 'fs'
import path from 'path'
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const data = req.body
  const logsDir = path.resolve('./logs')
  if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir)
  const filename = path.join(logsDir, `${Date.now()}.json`)
  fs.writeFileSync(filename, JSON.stringify(data, null, 2))
  // Return a simple log id
  res.json({ ok: true, logId: path.basename(filename) })
}
