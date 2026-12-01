import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { mockReports } from '../data/reports.js'

const ReportsContext = createContext(null)

export function ReportsProvider({ children }) {
  const [reports, setReports] = useLocalStorage('shareek-reports', mockReports)

  const addReport = (data) => {
    const report = { id: `p${Date.now()}`, status: 'open', createdAt: new Date().toISOString(), ...data }
    setReports([...reports, report])
  }

  const setReportStatus = (id, status) => {
    setReports(reports.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  return <ReportsContext.Provider value={{ reports, addReport, setReportStatus }}>{children}</ReportsContext.Provider>
}

export function useReports() {
  const ctx = useContext(ReportsContext)
  if (!ctx) throw new Error('useReports must be used inside <ReportsProvider>')
  return ctx
}
