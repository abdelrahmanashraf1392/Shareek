import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './index.css'
import App from './App.jsx'
import { LanguageProvider } from './i18n/LanguageContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ListingsProvider } from './context/ListingsContext.jsx'
import { BookingsProvider } from './context/BookingsContext.jsx'
import { ReportsProvider } from './context/ReportsContext.jsx'
import { FavoritesProvider } from './context/FavoritesContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <ListingsProvider>
            <BookingsProvider>
              <FavoritesProvider>
                <ReportsProvider>
                  <App />
                </ReportsProvider>
              </FavoritesProvider>
            </BookingsProvider>
          </ListingsProvider>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
