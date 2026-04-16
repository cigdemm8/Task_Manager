/**
 * @fileoverview HomePage bileşeni
 * Uygulamanın ana sayfası. Tüm CRUD işlemlerini (Ekle, Listele, Güncelle, Sil)
 * ve state yönetimini burada yönetir.
 */

import { useState, useEffect, useMemo } from 'react'
import { v4 as uuidv4 } from 'uuid'

import TaskForm from '../components/TaskForm'
import TaskCard from '../components/TaskCard'
import SearchBar from '../components/SearchBar'
import FilterBar from '../components/FilterBar'
import StatsBar from '../components/StatsBar'

// LocalStorage anahtarı
const STORAGE_KEY = 'taskflow_tasks'

// Başlangıç verisi yok — uygulama boş açılır
const SEED_TASKS = []

export default function HomePage() {
  // ─── State ───────────────────────────────────────────────────────────────
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : SEED_TASKS
    } catch {
      return SEED_TASKS
    }
  })

  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('createdAt_desc')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [showAddForm, setShowAddForm] = useState(false)
  const [toast, setToast] = useState(null)

  // ─── LocalStorage Sync ────────────────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  // ─── Toast ───────────────────────────────────────────────────────────────
  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  // ─── CRUD İşlemleri ──────────────────────────────────────────────────────

  /** ➕ Ekle */
  const handleAdd = (formData) => {
    const newTask = {
      id: uuidv4(),
      ...formData,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks(prev => [newTask, ...prev])
    setShowAddForm(false)
    showToast('Görev başarıyla eklendi!')
  }

  /** ✅ Tamamla / Geri Al */
  const handleToggle = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  /** ✏️ Güncelle */
  const handleUpdate = (id, formData) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, ...formData, updatedAt: new Date().toISOString() }
          : task
      )
    )
    showToast('Görev güncellendi.')
  }

  /** 🗑️ Sil */
  const handleDelete = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id))
    showToast('Görev silindi.', 'error')
  }

  /** 🧹 Tamamlananları temizle */
  const handleClearCompleted = () => {
    const completedCount = tasks.filter(t => t.completed).length
    setTasks(prev => prev.filter(task => !task.completed))
    showToast(`${completedCount} tamamlanan görev silindi.`)
  }

  // ─── Filtreleme & Sıralama ────────────────────────────────────────────────
  const priorityOrder = { high: 3, medium: 2, low: 1 }

  const filteredAndSorted = useMemo(() => {
    let result = [...tasks]

    // Durum filtresi
    if (filter === 'active') result = result.filter(t => !t.completed)
    if (filter === 'completed') result = result.filter(t => t.completed)

    // Kategori filtresi
    if (categoryFilter !== 'all') result = result.filter(t => t.category === categoryFilter)

    // Arama
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        t => t.title.toLowerCase().includes(q) || t.description?.toLowerCase().includes(q)
      )
    }

    // Sıralama
    result.sort((a, b) => {
      switch (sort) {
        case 'createdAt_asc': return new Date(a.createdAt) - new Date(b.createdAt)
        case 'createdAt_desc': return new Date(b.createdAt) - new Date(a.createdAt)
        case 'priority_desc': return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0)
        case 'dueDate_asc': {
          if (!a.dueDate) return 1
          if (!b.dueDate) return -1
          return new Date(a.dueDate) - new Date(b.dueDate)
        }
        default: return 0
      }
    })

    return result
  }, [tasks, filter, categoryFilter, searchQuery, sort])

  const completedCount = tasks.filter(t => t.completed).length

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-ink">
      {/* Header */}
      <header className="border-b border-border bg-surface/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <div>
              <h1 className="font-display font-bold text-lg text-zinc-100 leading-none">TaskFlow</h1>
              <p className="text-xs text-zinc-500 mt-0.5">Görev Yöneticisi</p>
            </div>
          </div>

          <button
            onClick={() => setShowAddForm(v => !v)}
            className={`btn-primary flex items-center gap-2 text-sm ${showAddForm ? 'bg-zinc-700 hover:bg-zinc-600' : ''}`}
          >
            <svg
              className={`h-4 w-4 transition-transform duration-300 ${showAddForm ? 'rotate-45' : ''}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            {showAddForm ? 'Kapat' : 'Yeni Görev'}
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-5">
        {/* İstatistikler */}
        {tasks.length > 0 && <StatsBar tasks={tasks} />}

        {/* Görev ekleme formu */}
        {showAddForm && (
          <div className="card border-accent/30 animate-slide-in">
            <h2 className="font-display font-semibold text-zinc-200 mb-4 flex items-center gap-2">
              <svg className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Yeni Görev Ekle
            </h2>
            <TaskForm onSubmit={handleAdd} onCancel={() => setShowAddForm(false)} />
          </div>
        )}

        {/* Arama */}
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {/* Filtreler */}
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          sort={sort}
          onSortChange={setSort}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={setCategoryFilter}
        />

        {/* Liste başlığı */}
        <div className="flex items-center justify-between">
          <h2 className="font-display font-semibold text-zinc-300">
            Görevler
            {filteredAndSorted.length > 0 && (
              <span className="ml-2 text-sm font-normal font-mono text-zinc-600">
                {filteredAndSorted.length}
              </span>
            )}
          </h2>
          {completedCount > 0 && (
            <button
              onClick={handleClearCompleted}
              className="text-xs text-zinc-500 hover:text-danger transition-colors flex items-center gap-1"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Tamamlananları Sil ({completedCount})
            </button>
          )}
        </div>

        {/* Görev listesi */}
        <div className="space-y-3">
          {filteredAndSorted.length > 0 ? (
            filteredAndSorted.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))
          ) : (
            <div className="text-center py-16 animate-fade-in">
              <div className="text-5xl mb-4">
                {searchQuery ? '🔍' : tasks.length === 0 ? '✨' : '🎉'}
              </div>
              <p className="font-display font-semibold text-zinc-400 text-lg">
                {searchQuery
                  ? 'Arama sonucu bulunamadı'
                  : tasks.length === 0
                    ? 'Henüz görev yok'
                    : 'Bu filtrede görev yok'}
              </p>
              <p className="text-zinc-600 text-sm mt-2">
                {searchQuery
                  ? `"${searchQuery}" için eşleşen görev bulunamadı.`
                  : tasks.length === 0
                    ? 'Yeni görev eklemek için "Yeni Görev" butonuna tıkla.'
                    : 'Filtreyi değiştirmeyi dene.'}
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Toast bildirimi */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border animate-bounce-in z-50 ${
            toast.type === 'error'
              ? 'bg-red-900/80 border-red-700/50 text-red-200 backdrop-blur-md'
              : 'bg-emerald-900/80 border-emerald-700/50 text-emerald-200 backdrop-blur-md'
          }`}
        >
          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${toast.type === 'error' ? 'bg-danger' : 'bg-success'}`} />
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}
    </div>
  )
}
