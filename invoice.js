import PDFDocument from 'pdfkit'
import fs from 'fs'
export async function createInvoicePdf(invoice, destPath) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument()
    const stream = fs.createWriteStream(destPath)
    doc.pipe(stream)
    doc.text('Invoice')
    doc.text(JSON.stringify(invoice, null, 2))
    doc.end()
    stream.on('finish', () => resolve())
    stream.on('error', reject)
  })
}
