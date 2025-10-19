import React, { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import { getERC20Decimals } from '../lib/erc20'

export default function PaymentForm({ provider, signer, address, onPaymentSent }) {
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [token, setToken] = useState('') // empty => native ETH
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  async function send() {
    if (!signer) return setStatus('Connect wallet')
    try {
      setSending(true)
      setStatus('Preparing...')
      if (!token) {
        const tx = await signer.sendTransaction({ to: recipient, value: ethers.parseEther(amount) })
        await tx.wait(1)
        onPaymentSent({ txHash: tx.hash, to: recipient, value: amount, token: 'ETH' })
        setStatus('Sent')
      } else {
        const decimals = await getERC20Decimals(token, provider)
        const parsed = ethers.parseUnits(amount, decimals)
        const erc20 = new ethers.Contract(token, [
          'function transfer(address to, uint256 amount) public returns (bool)'
        ], signer)
        const tx = await erc20.transfer(recipient, parsed)
        await tx.wait(1)
        onPaymentSent({ txHash: tx.hash, to: recipient, value: amount, token })
        setStatus('Token transfer sent')
      }
    } catch (err) {
      setStatus('Error: ' + (err.message || err))
    } finally { setSending(false) }
  }

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <div className="mb-2 text-sm text-gray-600">Send payment</div>
      <input className="w-full p-2 mb-2 border rounded" placeholder="Recipient" value={recipient} onChange={e=>setRecipient(e.target.value)} />
      <input className="w-full p-2 mb-2 border rounded" placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} />
      <input className="w-full p-2 mb-2 border rounded" placeholder="(Optional) ERC-20 token contract address" value={token} onChange={e=>setToken(e.target.value)} />
      <div className="flex justify-between items-center">
        <div className="text-xs text-gray-500">{status || 'Idle'}</div>
        <button onClick={send} disabled={sending} className="px-3 py-2 bg-indigo-600 text-white rounded">{sending ? 'Sending...' : 'Send'}</button>
      </div>
    </div>
  )
}
