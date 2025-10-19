import React from 'react'
import QRCode from 'qrcode.react'

export default function QRDisplay({ url }) {
  return (
    <div className="p-2 bg-slate-50 rounded">
      <div className="text-xs mb-2">Scan to pay</div>
      <QRCode value={url} size={180} />
      <div className="mt-2 text-xs break-words">{url}</div>
    </div>
  )
}
