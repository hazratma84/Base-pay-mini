import QRCode from 'qrcode'
export async function generateDataUrl(payload) {
  return await QRCode.toDataURL(payload)
}
