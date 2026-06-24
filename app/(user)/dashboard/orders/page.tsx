'use client';

import { useEffect, useState } from 'react';

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    // In real app we'd have /api/user/orders
    fetch('/api/admin/orders')
      .then(r => r.json())
      .then(data => {
        if (data.success) setOrders(data.data || []);
      });
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight mb-8">Order History</h1>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100 text-left text-sm">
            <tr>
              <th className="p-4">Item</th>
              <th className="p-4">Type</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? orders.map((o, i) => (
              <tr key={i} className="border-t">
                <td className="p-4 font-medium">{o.itemTitle}</td>
                <td className="p-4">{o.type}</td>
                <td className="p-4">₹{o.amount}</td>
                <td className="p-4">
                  <span className={o.status === 'paid' ? 'text-emerald-600' : ''}>{o.status}</span>
                </td>
                <td className="p-4 text-sm text-slate-500">{new Date(o.createdAt).toLocaleDateString()}</td>
              </tr>
            )) : (
              <tr><td colSpan={5} className="p-8 text-center text-slate-500">No orders yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
