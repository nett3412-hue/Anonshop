
import Head from 'next/head';
import { useEffect, useState } from 'react';
import useSWR from 'swr';
import { generateReply } from '../lib/chatbot';

const fetcher = (url) => fetch(url).then(r => r.json());

export default function Home() {
  const { data: products } = useSWR('/api/products', fetcher, { fallbackData: [] });
  const [profile, setProfile] = useState({ nickname:'', email:'', agreed:false });
  const [signed, setSigned] = useState(false);
  const [chat, setChat] = useState([{ from: 'bot', text: 'Bienvenido — recuerda: tu identidad es anónima.' }]);
  const [input, setInput] = useState('');

  useEffect(()=>{ }, []);

  async function register(e) {
    e.preventDefault();
    const res = await fetch('/api/register', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(profile) });
    if (res.ok) { setSigned(true); setChat(s=>[...s, {from:'bot', text:`Hola ${profile.nickname}` }]); }
    else alert('Error al registrar');
  }

  function sendChat(e) {
    e.preventDefault();
    if (!input) return;
    setChat(c=>[...c, { from:'user', text: input }]);
    const reply = generateReply(input, products || []);
    setTimeout(()=> setChat(c=>[...c, { from:'bot', text: reply }]), 500);
    setInput('');
  }

  return (
    <>
      <Head>
        <title>Mi Tienda Secreta</title>
        <meta name="description" content="Compra anónima y segura" />
      </Head>
      <div className="min-h-screen bg-gradient-to-br from-brand-50 to-white p-6">
        <header className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-brand-500 rounded-full flex items-center justify-center text-white font-bold">TS</div>
            <div>
              <h1 className="text-2xl font-extrabold">Mi Tienda Secreta</h1>
              <p className="text-sm text-gray-600">Compra +18 de forma privada y segura</p>
            </div>
          </div>
          <nav className="flex gap-4 items-center">
            <a className="px-3 py-1 rounded-full bg-white shadow">Catálogo</a>
            <a href="/admin/login" className="px-3 py-1 rounded-full bg-white shadow">Admin</a>
          </nav>
        </header>

        <main className="max-w-6xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="lg:col-span-1 bg-white p-4 rounded-xl shadow">
            {!signed ? (
              <form onSubmit={register} className="space-y-3">
                <h2 className="font-bold">Ingresar anónimo</h2>
                <input value={profile.nickname} onChange={e=>setProfile(p=>({...p, nickname:e.target.value}))} className="w-full border rounded p-2" placeholder="Nickname (ej: LinceAzul)" />
                <input value={profile.email} onChange={e=>setProfile(p=>({...p, email:e.target.value}))} className="w-full border rounded p-2" placeholder="correo@ejemplo.com" />
                <label className="flex items-center gap-2"><input type="checkbox" checked={profile.agreed} onChange={e=>setProfile(p=>({...p, agreed:e.target.checked}))} /> Acepto términos y confirmo 18+</label>
                <button className="w-full bg-brand-500 text-white py-2 rounded">Entrar</button>
              </form>
            ) : (
              <div>
                <h3 className="font-semibold">Perfil</h3>
                <p>Nickname: <strong>{profile.nickname}</strong></p>
                <p>Email: <em>{profile.email}</em></p>
                <button onClick={()=>{ setSigned(false); setProfile({nickname:'',email:'',agreed:false}) }} className="text-sm text-brand-700">Cerrar sesión</button>
              </div>
            )}

            <div className="mt-6 border-t pt-4">
              <h4 className="font-semibold">Chat anónimo</h4>
              <div className="h-48 overflow-auto p-2 bg-gray-50 rounded mt-2">
                {chat.map((m,i)=> <div key={i} className={'mb-2 ' + (m.from==='bot' ? 'text-gray-700':'text-right') }><div className={'inline-block p-2 rounded ' + (m.from==='bot' ? 'bg-white':'bg-brand-50')}>{m.text}</div></div>)}
              </div>
              <form onSubmit={sendChat} className="mt-2 flex gap-2">
                <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 border rounded p-2" placeholder="Escribe..." />
                <button className="px-3 py-2 bg-brand-500 text-white rounded">Enviar</button>
              </form>
            </div>
          </aside>

          <section className="lg:col-span-2 bg-white p-4 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Catálogo</h2>
              <input className="border rounded p-2" placeholder="Buscar..." />
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {(products||[]).map(p => (
                <article key={p.id} className="border rounded-lg p-3 flex gap-3">
                  <img src={p.imageUrl || 'https://images.unsplash.com/photo-1581091215367-6f6b8b8ea4a9?w=800&q=60&auto=format&fit=crop'} alt={p.title} className="w-28 h-28 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{p.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-3">{p.description}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <strong>${p.price.toFixed(2)}</strong>
                      <button className="px-3 py-1 bg-brand-500 text-white rounded" onClick={()=>alert('Agregar al carrito (implementa)')}>Agregar</button>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">Stock: {p.quantity}</div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="lg:col-span-1 bg-white p-4 rounded-xl shadow">
            <h3 className="font-bold">Carrito</h3>
            <p className="text-sm text-gray-500">Funcionalidad de pago pendiente (integra Stripe/PayU).</p>

            <div className="mt-4">
              <h4 className="font-semibold">Quejas / Sugerencias</h4>
              <FeedbackForm />
            </div>
          </aside>
        </main>

        <footer className="max-w-6xl mx-auto mt-8 text-center text-xs text-gray-500">
          © Tienda Anónima — Recuerda: solo guardamos nickname y email para promociones.
        </footer>
      </div>
    </>
  );
}

function FeedbackForm(){
  const [msg, setMsg] = useState('');
  const [type, setType] = useState('queja');
  async function submit(e){
    e.preventDefault();
    const res = await fetch('/api/feedback', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type, message: msg }) });
    if (res.ok) { alert('Gracias, lo recibimos.'); setMsg(''); }
    else alert('Error');
  }
  return (
    <form onSubmit={submit} className="space-y-2 mt-2">
      <select value={type} onChange={e=>setType(e.target.value)} className="w-full border rounded p-2">
        <option value="queja">Queja</option>
        <option value="sugerencia">Sugerencia</option>
      </select>
      <textarea value={msg} onChange={e=>setMsg(e.target.value)} className="w-full border rounded p-2" placeholder="Escribe tu mensaje" />
      <button className="w-full bg-brand-500 text-white py-2 rounded">Enviar</button>
    </form>
  );
}
