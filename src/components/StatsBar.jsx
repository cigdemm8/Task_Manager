/**
 * @fileoverview StatsBar bileşeni
 * Görev istatistiklerini üst kısımda özetler
 */

/**
 * @param {{ tasks: Array }} props
 */
export default function StatsBar({ tasks }) {
  const total = tasks.length
  const completed = tasks.filter(t => t.completed).length
  const active = total - completed
  const highPriority = tasks.filter(t => t.priority === 'high' && !t.completed).length
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0

  const stats = [
    { label: 'Toplam', value: total, color: 'text-zinc-300' },
    { label: 'Aktif', value: active, color: 'text-accent-light' },
    { label: 'Tamamlanan', value: completed, color: 'text-success' },
    { label: 'Acil', value: highPriority, color: 'text-danger' },
  ]

  return (
    <div className="card">
      {/* İlerleme çubuğu */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-zinc-400">Genel İlerleme</span>
        <span className="text-sm font-mono text-zinc-300">{percentage}%</span>
      </div>

      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full transition-all duration-700 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* İstatistik kutucukları */}
      <div className="grid grid-cols-4 gap-3">
        {stats.map(({ label, value, color }) => (
          <div key={label} className="text-center">
            <div className={`text-2xl font-display font-bold ${color}`}>{value}</div>
            <div className="text-xs text-zinc-600 mt-0.5">{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
