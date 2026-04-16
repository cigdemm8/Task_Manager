/**
 * @fileoverview App bileşeni — Uygulamanın kök bileşeni
 * Routing ve global layout buradan yönetilir.
 */

import HomePage from './pages/HomePage'

export default function App() {
  return (
    <div className="font-body">
      <HomePage />
    </div>
  )
}
