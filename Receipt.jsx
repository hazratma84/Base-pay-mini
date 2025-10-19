export default function Receipt({ data }) {
  return (
    <div className="p-3 bg-white rounded shadow text-sm">
      <div><strong>Tx</strong>: {data.txHash}</div>
      <div><strong>To</strong>: {data.to}</div>
      <div><strong>Amount</strong>: {data.value} {data.token || 'ETH'}</div>
      <div><strong>Logged ID</strong>: {data.logId || '—'}</div>
    </div>
  )
}
