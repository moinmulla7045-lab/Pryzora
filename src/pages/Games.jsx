import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const games = [
  { name: 'Math Blitz', category: 'Puzzle', entry: 25, prize: 100, emoji: '⚡', route: '/games/math-blitz', online: 1287 },
  { name: 'Card Match', category: 'Card', entry: 10, prize: 40, emoji: '🃏', route: null, online: 834 },
  { name: 'Word Rush', category: 'Puzzle', entry: 15, prize: 60, emoji: '📝', route: null, online: 772 },
  { name: 'TicTac Pro', category: 'Strategy', entry: 5, prize: 18, emoji: '⭕', route: null, online: 544 },
  { name: 'Color Sequence', category: 'Arcade', entry: 10, prize: 35, emoji: '🎨', route: null, online: 689 },
  { name: 'Number Puzzle', category: 'Puzzle', entry: 20, prize: 80, emoji: '🔢', route: null, online: 915 },
];

export default function Games() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const chips = ['All', 'Puzzle', 'Card', 'Strategy', 'Arcade'];

  const filtered = useMemo(
    () => games.filter((g) => (filter === 'All' || g.category === filter) && g.name.toLowerCase().includes(search.toLowerCase())),
    [search, filter]
  );

  return (
    <div className="space-y-4 py-4">
      <div className="glass-card flex items-center gap-2 px-3 py-2"><Search size={16} className="text-gray-400" /><input className="w-full bg-transparent outline-none" placeholder="Search games" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      <div className="flex gap-2 overflow-x-auto">{chips.map((c) => <button key={c} onClick={() => setFilter(c)} className={filter === c ? 'neon-glow rounded-full bg-gradient-to-r from-electric to-cyanGlow px-3 py-1 text-sm' : 'rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm'}>{c}</button>)}</div>
      <div className="grid grid-cols-2 gap-3">{filtered.map((g) => <div key={g.name} className="glass-card p-3"><div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-cyanGlow text-2xl">{g.emoji}</div><p className="font-bold">{g.name}</p><span className="text-xs text-neon">{g.category}</span><p className="text-xs">Entry ₹{g.entry}</p><p className="text-xs">Prize ₹{g.prize}</p><p className="text-xs text-gray-400">{g.online} online</p><button onClick={() => (g.route ? navigate(g.route) : alert('Coming Soon!'))} className={g.route ? 'neon-glow mt-2 w-full rounded-lg bg-gradient-to-r from-electric to-cyanGlow py-1 text-xs font-bold' : 'mt-2 w-full rounded-lg bg-white/10 py-1 text-xs text-gray-500'}>PLAY NOW</button></div>)}</div>
    </div>
  );
}
