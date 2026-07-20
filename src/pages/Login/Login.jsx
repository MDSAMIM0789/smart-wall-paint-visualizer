import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineMail, HiOutlineLockClosed } from 'react-icons/hi'
import { FcGoogle } from 'react-icons/fc'
import { useApp } from '../../context/AppContext.jsx'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const { setUser } = useApp()
  const navigate = useNavigate()

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      setError('Enter both email and password.')
      return
    }
    // Backend not connected yet — mock a session so the flow is fully demoable.
    setUser({ name: form.email.split('@')[0], email: form.email })
    navigate('/dashboard')
  }

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-6 py-16 bg-gradient-to-br from-bgsoft to-white">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card w-full max-w-md p-10">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
        <p className="text-sm text-slate-500 mt-1 mb-8">Log in to access your saved projects.</p>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700">Email</label>
            <div className="relative mt-1">
              <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                className="w-full rounded-card border border-slate-200 pl-10 pr-4 py-3 text-sm focus-ring"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-slate-700">Password</label>
              <Link to="#" className="text-xs text-primary font-medium">Forgot password?</Link>
            </div>
            <div className="relative mt-1">
              <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                className="w-full rounded-card border border-slate-200 pl-10 pr-4 py-3 text-sm focus-ring"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
          <button type="submit" className="btn-primary w-full">Log In</button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="h-px bg-slate-200 flex-1" />
          <span className="text-xs text-slate-400">or</span>
          <div className="h-px bg-slate-200 flex-1" />
        </div>

        <button className="btn-secondary w-full">
          <FcGoogle size={18} /> Continue with Google
        </button>

        <p className="text-center text-sm text-slate-500 mt-8">
          Don't have an account? <Link to="/register" className="text-primary font-semibold">Sign up</Link>
        </p>
      </motion.div>
    </div>
  )
}
