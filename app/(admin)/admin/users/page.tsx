'use client';

import { useEffect, useState } from 'react';

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/admin/users').then(r => r.json()).then(d => {
      if (d.success) setUsers(d.data);
    });
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold mb-8 text-white">Users ({users.length})</h1>
      <div className="bg-white/5 rounded-2xl overflow-hidden">
        <table className="w-full text-sm text-white">
          <thead className="border-b border-white/10"><tr><th className="text-left p-4">Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i} className="border-b border-white/10">
                <td className="p-4">{u.name}</td>
                <td>{u.email}</td>
                <td><span className={u.role === 'admin' ? 'text-red-400' : ''}>{u.role}</span></td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
