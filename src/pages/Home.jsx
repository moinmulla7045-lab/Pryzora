import { Crown, Trophy, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const stats = [
    { label: 'Live Players', value: '12.4k', icon: Users },
    { label: 'Prize Pool', value: '₹1.5Cr', icon: Trophy },
    { label: 'Winners', value: '4.2k', icon: Crown },
  ];
  const winners = [
    { name: 'Rohan K', game: 'Math Blitz', time: '2m ago', prize: '₹320' },
    { name: 'Aisha P', game: 'Word Rush', time: '6m ago', prize: '₹280' },
    { name: 'Dev M', game: 'Card Match', time: '9m ago', prize: '₹240' },
  ];

  return (
    <div className="space-y-4 py-4">
      <section className="rounded-2xl p-5" style={{ background: 'linear-gradient(135deg, #1E1B4B, #7C3AED, #06B6D4)' }}>
        <h2 className="text-2xl font-bold">WIN REAL CASH DAILY 💸</h2><p className="mt-1 text-sm text-white/80">Play skill battles & tournaments.</p>
        <button onClick={() => navigate('/games')} className="neon-glow mt-4 rounded-xl bg-black/30 px-4 py-2 font-bold">PLAY NOW</button>
      </section>
      <section className="grid grid-cols-3 gap-2">{stats.map((s)=><div key={s.label} className="glass-card p-3 text-center"><s.icon size={16} className="mx-auto text-neon"/><p className="text-lg font-bold">{s.value}</p><p className="text-xs text-gray-400">{s.label}</p></div>)}</section>
      <section className="rounded-2xl bg-gradient-to-r from-electric to-cyanGlow p-[1px]"><div className="rounded-2xl bg-cardBg p-4"><p className="text-xs text-gray-400">FEATURED TOURNAMENT</p><h3 className="text-lg font-bold">Math Blitz Masters</h3><p className="text-yellow-300">Prize ₹50,000</p><button onClick={()=>navigate('/tournaments')} className="mt-2 rounded-lg border border-white/20 px-3 py-1">JOIN</button></div></section>
      <section className="glass-card p-4"><h4 className="mb-2 font-bold">Recent Winners</h4><div className="space-y-2">{winners.map((w,i)=><div key={w.name} className="flex items-center justify-between border-b border-white/5 pb-2"><div><p className="font-semibold">#{i+1} {w.name}</p><p className="text-xs text-gray-400">{w.game} • {w.time}</p></div><p className="font-bold text-green-400">{w.prize}</p></div>)}</div></section>
    </div>
  );
}
