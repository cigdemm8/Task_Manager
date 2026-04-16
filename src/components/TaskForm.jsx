/**
 * @fileoverview TaskForm bileşeni
 * Görev ekleme ve güncelleme formunu yönetir (Ekle + Güncelleme işlemleri)
 */

import { useState, useEffect } from 'react'
import { CATEGORIES, PRIORITY_LEVELS, createEmptyTask } from '../interfaces/Task'

/**
 * @param {{ onSubmit: Function, initialData?: Object, onCancel?: Function, isEditing?: boolean }} props
 */
export default function TaskForm({ onSubmit, initialData = null, onCancel, isEditing = false }) {
  const [formData, setFormData] = useState(createEmptyTask())
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Düzenleme modunda formu doldur
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        priority: initialData.priority || 'medium',
        category: initialData.category || 'personal',
        dueDate: initialData.dueDate || '',
      })
    } else {
      setFormData(createEmptyTask())
    }
    setErrors({})
  }, [initialData])

  // ─── Validasyon ──────────────────────────────────────────────────────────
  const validate = () => {
    const newErrors = {}
    if (!formData.title.trim()) {
      newErrors.title = 'Görev başlığı zorunludur.'
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Başlık en az 3 karakter olmalıdır.'
    } else if (formData.title.trim().length > 100) {
      newErrors.title = 'Başlık en fazla 100 karakter olabilir.'
    }
    if (formData.description.length > 300) {
      newErrors.description = 'Açıklama en fazla 300 karakter olabilir.'
    }
    return newErrors
  }

  // ─── Handlers ────────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Yazarken ilgili hatayı temizle
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit({ ...formData, title: formData.title.trim() })
      if (!isEditing) {
        setFormData(createEmptyTask())
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Başlık */}
      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-1.5">
          Görev Başlığı <span className="text-accent">*</span>
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Ne yapılacak?"
          className={`input-field font-display text-base ${errors.title ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
          autoFocus={!isEditing}
        />
        {errors.title && (
          <p className="mt-1 text-xs text-danger animate-fade-in">{errors.title}</p>
        )}
      </div>

      {/* Açıklama */}
      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-1.5">
          Açıklama{' '}
          <span className="text-zinc-600 font-normal">(opsiyonel)</span>
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Detayları buraya yazın..."
          rows={3}
          className={`input-field resize-none ${errors.description ? 'border-red-500' : ''}`}
        />
        <div className="flex justify-between mt-1">
          {errors.description ? (
            <p className="text-xs text-danger">{errors.description}</p>
          ) : <span />}
          <span className={`text-xs font-mono ${formData.description.length > 270 ? 'text-warning' : 'text-zinc-600'}`}>
            {formData.description.length}/300
          </span>
        </div>
      </div>

      {/* Öncelik & Kategori - yan yana */}
      <div className="grid grid-cols-2 gap-3">
        {/* Öncelik */}
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-1.5">
            Öncelik
          </label>
          <div className="flex gap-2">
            {Object.entries(PRIORITY_LEVELS).map(([key, val]) => (
              <button
                type="button"
                key={key}
                onClick={() => setFormData(prev => ({ ...prev, priority: key }))}
                className={`flex-1 py-2 rounded-lg text-xs font-medium border transition-all duration-150 ${
                  formData.priority === key
                    ? `${val.bg} ${val.color} ${val.border}`
                    : 'bg-surface border-border text-zinc-500 hover:border-zinc-500'
                }`}
              >
                {val.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bitiş tarihi */}
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-1.5">
            Bitiş Tarihi
          </label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            min={today}
            onChange={handleChange}
            className="input-field text-sm"
            style={{ colorScheme: 'dark' }}
          />
        </div>
      </div>

      {/* Kategori */}
      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-1.5">
          Kategori
        </label>
        <div className="flex flex-wrap gap-2">
          {Object.entries(CATEGORIES).map(([key, val]) => (
            <button
              type="button"
              key={key}
              onClick={() => setFormData(prev => ({ ...prev, category: key }))}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-all duration-150 ${
                formData.category === key
                  ? 'bg-accent/20 text-accent-light border-accent/40'
                  : 'bg-surface border-border text-zinc-400 hover:border-zinc-500'
              }`}
            >
              <span>{val.emoji}</span>
              <span>{val.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Butonlar */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {isEditing
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              }
            </svg>
          )}
          {isEditing ? 'Güncelle' : 'Görev Ekle'}
        </button>

        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            İptal
          </button>
        )}
      </div>
    </form>
  )
}
