import React, { useEffect, useState } from 'react'
import { ethers } from 'ethers'
import PaymentForm from '../components/PaymentForm'
import QRDisplay from '../components/QRDisplay'
import Receipt from '../components/Receipt'

export default function Home() {
  const [provider, setProvider] = useState(null)
  const [signer, setSigner] = useState(null)
  const [address, setAddress] = useState('')
  const [receipt, setReceipt] = useState(null)
  const [qrUrl, setQrUrl] = useState('')

  useEffect(()=>{
    if (typeof window !== 'undefined' && window.ethereum) {
      const p = new ethers.BrowserProvider(window.ethereum)
      setProvider(p)
      window.ethereum.on('accountsChanged', () => window.location.reload())
    }
  }, [])

  async function connect() {
    if (!provider) return alert('Install MetaMask')
    await provider.send('eth_requestAccounts', [])
    const s = await provider.getSigner()
    setSigner(s)
    const a = await s.getAddress()
    setAddress(a)
  }

  async function onPaymentSent(details) {
    try {
      const res = await fetch('/api/log-payment', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify(details) })
      const json = await res.json()
      setReceipt({ ...details, logId: json.logId })
    } catch (e) {
      console.error(e)
    }
  }

  function makeQrForPayment() {
    const url = `basepay:?to=${address}&amount=0.001`
    setQrUrl(url)
  }

  return (
    <div className="min-h-screen p-6 bg-slate-50">
      <div className="max-w-3xl mx-auto">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Base On-Chain Pay</h1>
          <div>
            {address ? <div className="font-mono text-sm">{address}</div> : <button onClick={connect} className="px-3 py-2 bg-indigo-600 text-white rounded">Connect</button>}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PaymentForm provider={provider} signer={signer} address={address} onPaymentSent={onPaymentSent} />

          <div className="space-y-4">
            <div className="p-4 bg-white rounded shadow">
              <button onClick={makeQrForPayment} className="px-3 py-2 bg-green-600 text-white rounded">Generate QR-pay for me</button>
              {qrUrl && <QRDisplay url={qrUrl} />}
            </div>

            {receipt && <Receipt data={receipt} />}
          </div>
        </div>
      </div>
    </div>
  )
}
