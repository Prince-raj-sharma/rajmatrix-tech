'use client';

import { useEffect, useState } from 'react';

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    const res = await fetch('/api/admin/orders');
    const data = await res.json();
    if (data.success) setOrders(data.data);
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleAction = async (orderId: string, action: 'approve' | 'reject') => {
    const remarks = prompt(`Enter remarks for ${action}:`);
    if (!remarks && action === 'reject') return alert('Remarks required for rejection');

    setLoading(true);
    const res = await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, action, remarks }),
    });
    const result = await res.json();
    setLoading(false);

    if (result.success) {
      alert(`Payment ${action}ed successfully`);
      fetchOrders();
    } else {
      alert(result.error);
    }
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-semibold mb-8">Manual Payment Verification</h1>

      <div className="space-y-4">
        {orders.filter(o => o.paymentMethod === 'manual' || o.status === 'pending_verification').map(order => (
          <div key={order._id} className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><strong>User:</strong> {(order.userId as any)?.email}</div>
              <div><strong>Item:</strong> {order.itemTitle}</div>
              <div><strong>Amount:</strong> ₹{order.amount}</div>
              <div><strong>Status:</strong> <span className="text-yellow-400">{order.status}</span></div>
              {order.utr && <div><strong>UTR:</strong> {order.utr}</div>}
              {order.screenshotUrl && (
                <div>
                  <strong>Screenshot:</strong><br />
                  <a href={order.screenshotUrl} target="_blank" className="text-blue-400">View Screenshot</a>
                </div>
              )}
            </div>

            {order.status === 'pending_verification' && (
              <div className="flex gap-3 mt-6">
                <button onClick={() => handleAction(order._id, 'approve')} disabled={loading} className="px-5 py-2 bg-emerald-600 rounded">Approve</button>
                <button onClick={() => handleAction(order._id, 'reject')} disabled={loading} className="px-5 py-2 bg-red-600 rounded">Reject</button>
              </div>
            )}
            {order.remarks && <div className="mt-3 text-xs text-white/60">Remarks: {order.remarks}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
