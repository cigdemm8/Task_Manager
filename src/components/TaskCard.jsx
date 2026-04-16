/**
 * @fileoverview TaskCard bileşeni
 * Tek bir görevi kart olarak gösterir; tamamla, düzenle, sil işlemlerini sunar
 */

import { useState } from 'react'
import { PRIORITY_LEVELS, CATEGORIES } from '../interfaces/Task'
import TaskForm from './TaskForm'

/**
 * @param {{ task: Object, onToggle: Function, onDelete: Function, onUpdate: Function }} props
 */
export default function TaskCard({ task, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const priority = PRIORITY_LEVELS[task.priority]
  const category = CATEGORIES[task.category]

  // Bitiş tarihi hesaplama
  const getDueDateInfo = () => {
    if (!task.dueDate) return null
    const due = new Date(task.dueDate + 'T23:59:59')
    const now = new Date()
    const diffMs = due - now
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

    if (diffDays < 0) return { label: `${Math.abs(diffDays)} gün gecikti`, color: 'text-danger' }
    if (diffDays === 0) return { label: 'Bugün bitiyor!', color: 'text-warning' }
    if (diffDays === 1) return { label: 'Yarın bitiyor', color: 'text-warning' }
    return { label: `${diffDays} gün kaldı`, color: 'text-zinc-400' }
  }

  const dueDateInfo = getDueDateInfo()

  const formattedDate = task.createdAt
    ? new Date(task.createdAt).toLocaleDateString('tr-TR', {
        day: 'numeric', month: 'short', year: 'numeric'
      })
    : ''

  const handleUpdate = async (data) => {
    await onUpdate(task.id, data)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="card border-accent/40 animate-slide-in">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-zinc-200">Görevi Düzenle</h3>
          <button
            onClick={() => setIsEditing(false)}
            className="text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <TaskForm
          onSubmit={handleUpdate}
          initialData={task}
          onCancel={() => setIsEditing(false)}
          isEditing
        />
      </div>
    )
  }

  return (
    <div
      className={`card group hover:border-zinc-600 animate-slide-in ${
        task.completed ? 'opacity-60' : ''
      }`}
    >
      <div className="flex gap-3">
        {/* Checkbox */}
        <div className="mt-0.5">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="task-checkbox"
            aria-label={`${task.title} görevini ${task.completed ? 'tamamlanmadı' : 'tamamlandı'} olarak işaretle`}
          />
        </div>

        {/* İçerik */}
        <div className="flex-1 min-w-0">
          {/* Başlık satırı */}
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`font-display font-semibold text-base leading-snug ${
                task.completed
                  ? 'text-zinc-500 line-through decoration-zinc-600'
                  : 'text-zinc-100'
              }`}
            >
              {task.title}
            </h3>

            {/* Aksiyon butonları */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0">
              {/* Düzenle */}
              <button
                onClick={() => setIsEditing(true)}
                disabled={task.completed}
                className="p-1.5 rounded-lg text-zinc-500 hover:text-accent-light hover:bg-accent/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                title="Düzenle"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>

              {/* Sil */}
              {!showDeleteConfirm ? (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="p-1.5 rounded-lg text-zinc-500 hover:text-danger hover:bg-red-500/10 transition-all"
                  title="Sil"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              ) : (
                <div className="flex items-center gap-1 animate-fade-in">
                  <span className="text-xs text-zinc-500">Emin misin?</span>
                  <button
                    onClick={() => onDelete(task.id)}
                    className="p-1.5 rounded-lg bg-red-500/20 text-danger hover:bg-red-500/30 transition-all"
                    title="Evet, sil"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="p-1.5 rounded-lg bg-zinc-700/50 text-zinc-400 hover:bg-zinc-700 transition-all"
                    title="Vazgeç"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Açıklama */}
          {task.description && (
            <p className="text-sm text-zinc-500 mt-1 leading-relaxed line-clamp-2">
              {task.description}
            </p>
          )}

          {/* Badge'ler & Meta */}
          <div className="flex items-center flex-wrap gap-2 mt-3">
            {/* Öncelik */}
            <span className={`badge border ${priority.bg} ${priority.color} ${priority.border}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${priority.dot} ${!task.completed ? 'priority-pulse' : ''}`} />
              {priority.label}
            </span>

            {/* Kategori */}
            <span className="badge bg-zinc-800 border border-zinc-700 text-zinc-400">
              {category.emoji} {category.label}
            </span>

            {/* Bitiş tarihi */}
            {dueDateInfo && !task.completed && (
              <span className={`badge bg-zinc-800/50 border border-zinc-700/50 ${dueDateInfo.color}`}>
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {dueDateInfo.label}
              </span>
            )}

            {/* Oluşturma tarihi */}
            <span className="text-xs text-zinc-600 font-mono ml-auto">
              {formattedDate}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
