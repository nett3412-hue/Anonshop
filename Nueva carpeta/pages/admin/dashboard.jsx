
import { useEffect, useState } from 'react';

function api(url, opts){ const token = localStorage.getItem('admin_token'); return fetch(url, { ...(opts||{}), headers: { ...(opts?.headers||{}), Authorization: `Bearer ${token}`, 'Content-Type':'application/json' } }); }

export default function AdminDashboard(){
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [feedback, setFeedback] = useState([]);

  useEffect(()=>{ fetchData(); },[]);

  async function fetchData(){
    const p = await (await api('/api/products')).json();
    const o = await (await api('/api/orders')).json().catch(()=>[]);
    const f = await (await api('/api/feedback')).json().catch(()=>[]);
    setProducts(p||[]);
    setOrders(o||[]);
    setFeedback(f||[]);
  }

  async function createProduct(e){
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = { title: fd.get('title'), price: fd.get('price'), quantity: fd.get('quantity'), colors: fd.get('colors'), sizes: fd.get('sizes'), description: fd.get('description'), imageUrl: fd.get('imageUrl') };
    const res = await api('/api/products', { method:'POST', body: JSON.stringify(data) });
    if (res.ok) { fetchData(); e.target.reset(); } else { alert('Error'); }
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-brand-50 to-white">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>

        <section className="mt-4">
          <h2 className="font-semibold">Inventario</h2>
          <form onSubmit={createProduct} className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
            <input name="title" placeholder="Título" className="border rounded p-2" required />
            <input name="price" placeholder="Precio" className="border rounded p-2" required />
            <input name="quantity" placeholder="Cantidad" className="border rounded p-2" required />
            <input name="colors" placeholder="Colores (CSV)" className="border rounded p-2" />
            <input name="sizes" placeholder="Tallas (CSV)" className="border rounded p-2" />
            <input name="imageUrl" placeholder="URL imagen" className="border rounded p-2" />
            <textarea name="description" placeholder="Descripción" className="border rounded p-2 md:col-span-2" />
            <button className="bg-brand-500 text-white py-2 rounded md:col-span-2">Crear producto</button>
          </form>

          <ul className="mt-4">
            {products.map(p=> <li key={p.id} className="py-2 border-b">{p.title} — Cant: {p.quantity}</li>)}
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="font-semibold">Órdenes</h2>
          <ul>{orders.map(o=> <li key={o.id} className="py-2 border-b">ID {o.id} — Total: {o.total} — Items: {o.items}</li>)}</ul>
        </section>

        <section className="mt-6">
          <h2 className="font-semibold">Quejas / Sugerencias</h2>
          <ul>{feedback.map(f=> <li key={f.id} className="py-2 border-b">{f.type}: {f.message}</li>)}</ul>
        </section>
      </div>
    </div>
  );
}
