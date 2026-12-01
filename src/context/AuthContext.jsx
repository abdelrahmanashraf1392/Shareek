import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { demoUsers, otherUsers } from '../data/users.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

const AuthContext = createContext(null)
const STORAGE_KEY = 'shareek-user'

export const homeForRole = { seeker: '/account', host: '/host', admin: '/admin' }

export function hostEntry(user) {
  if (!user) return { to: '/register', state: { role: 'host' } }
  if (user.role === 'host') return { to: '/host' }
  return null
}

function readUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeUser(user) {
  try {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {}
}

const withoutPassword = ({ password, ...safe }) => safe

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser)
  const [registered, setRegistered] = useState([])
  const [blockedIds, setBlockedIds] = useLocalStorage('shareek-blocked', [])

  const users = useMemo(() => [...demoUsers, ...otherUsers, ...registered].map(withoutPassword), [registered])

  const toggleBlock = (id) => {
    setBlockedIds(blockedIds.includes(id) ? blockedIds.filter((x) => x !== id) : [...blockedIds, id])
  }

  const login = useCallback(
    (email, password) => {
      const wanted = email.trim().toLowerCase()
      const found = [...demoUsers, ...registered].find((u) => u.email.toLowerCase() === wanted && u.password === password)
      if (!found) return { ok: false }
      if (blockedIds.includes(found.id)) return { ok: false, reason: 'blocked' }
      const safe = withoutPassword(found)
      setUser(safe)
      writeUser(safe)
      return { ok: true, user: safe }
    },
    [registered, blockedIds],
  )

  const register = useCallback(
    ({ name, email, password, role }) => {
      const wanted = email.trim().toLowerCase()
      if ([...demoUsers, ...registered].some((u) => u.email.toLowerCase() === wanted)) {
        return { ok: false, reason: 'exists' }
      }
      const account = { id: `u${Date.now()}`, name: name.trim(), email: email.trim(), password, role: role === 'host' ? 'host' : 'seeker' }
      setRegistered((list) => [...list, account])
      const safe = withoutPassword(account)
      setUser(safe)
      writeUser(safe)
      return { ok: true, user: safe }
    },
    [registered],
  )

  const logout = useCallback(() => {
    setUser(null)
    writeUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, users, blockedIds, toggleBlock, login, register, logout }),
    [user, users, blockedIds, login, register, logout],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
