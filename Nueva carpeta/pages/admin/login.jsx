
import { useState } from 'react';
import Router from 'next/router';

export default function AdminLogin(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  async function submit(e){
    e.preventDefault();
    const r = await fetch('/api/admin/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password }) });
    const j = await r.json();
    if (r.ok) { localStorage.setItem('admin_token', j.token); Router.push('/admin/dashboard'); }
    else alert(j.error || 'Error');
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 to-white">
      <div className="bg-white p-6 rounded-xl shadow w-full max-w-md">
        <h1 className="text-xl font-bold mb-4">Admin login</h1>
        <form onSubmit={submit} className="space-y-3">
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" className="w-full border rounded p-2" />
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" className="w-full border rounded p-2" />
          <button className="w-full bg-brand-500 text-white py-2 rounded">Entrar</button>
        </form>
      </div>
    </div>
  );
}
