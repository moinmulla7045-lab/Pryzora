import { Bell, ChevronRight, CircleHelp, LogOut, Lock, Settings, User } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Toggle({on,onChange}){return <button onClick={onChange} className={`relative h-6 w-11 rounded-full transition ${on?'bg-electric':'bg-white/20'}`}><span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${on?'left-5':'left-0.5'}`}/></button>}
function Row({icon:Icon,label,right}){return <div className="glass-card flex items-center justify-between p-4"><div className="flex items-center gap-3"><Icon size={18} className="text-neon"/><span>{label}</span></div>{right}</div>}
export default function SettingsPage(){const {logout}=useAuth(); const navigate=useNavigate(); const [n,setN]=useState(true); const [s,setS]=useState(false);
return <div className="space-y-3 py-4"><Row icon={User} label="Account Settings" right={<ChevronRight size={18} className="text-gray-500"/>}/><Row icon={Bell} label="Notifications" right={<Toggle on={n} onChange={()=>setN(v=>!v)}/>}/><Row icon={Settings} label="Sound & Vibration" right={<Toggle on={s} onChange={()=>setS(v=>!v)}/>}/><Row icon={Lock} label="Privacy & Security" right={<ChevronRight size={18} className="text-gray-500"/>}/><Row icon={CircleHelp} label="Help & Support" right={<ChevronRight size={18} className="text-gray-500"/>}/><Row icon={Settings} label="About pryzpro" right={<ChevronRight size={18} className="text-gray-500"/>}/><button onClick={()=>{logout();navigate('/login');}} className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/50 bg-red-500/10 py-3 font-bold text-red-300"><LogOut size={16}/>Logout</button></div>}
