import { Eye, EyeOff, Zap } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }
    setError('');
    login(email, name);
    navigate('/');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-darkBg px-4">
      <form onSubmit={onSubmit} className="glass-card w-full max-w-sm p-6">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-cyanGlow">
            <Zap className="text-white" />
          </div>
          <h1 className="text-2xl font-bold">Welcome to pryzpro</h1>
        </div>
        {isSignup && (
          <input className="mb-3 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2" placeholder="Full Name" value={name} onChange={(e)=>setName(e.target.value)} />
        )}
        <input className="mb-3 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <div className="relative mb-3">
          <input type={showPassword ? 'text' : 'password'} className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 pr-10" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" onClick={()=>setShowPassword((s)=>!s)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
        </div>
        {error && <p className="mb-3 text-sm text-red-400">{error}</p>}
        <button className="neon-glow mb-3 w-full rounded-xl bg-gradient-to-r from-electric to-cyanGlow py-2 font-bold">{isSignup ? 'Create Account' : 'Login'}</button>
        <button type="button" onClick={()=>{login('google@nexus.com','Google User');navigate('/');}} className="mb-3 w-full rounded-xl border border-white/10 bg-white/5 py-2">Continue with Google</button>
        <button type="button" onClick={()=>setIsSignup((v)=>!v)} className="w-full text-sm text-neon">{isSignup ? 'Already have an account? Login' : "Don't have an account? Sign up"}</button>
      </form>
    </div>
  );
}
