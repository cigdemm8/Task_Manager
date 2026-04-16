/**
 * @fileoverview Task veri modeli ve sabitler
 * Interfaces klasörü - TypeScript interface karşılığı JSDoc tanımları
 */

/**
 * @typedef {Object} Task
 * @property {string}   id          - UUID ile oluşturulan benzersiz kimlik
 * @property {string}   title       - Görev başlığı (zorunlu)
 * @property {string}   description - Görev açıklaması (opsiyonel)
 * @property {Priority} priority    - Öncelik seviyesi: 'low' | 'medium' | 'high'
 * @property {Category} category    - Kategori: 'work' | 'personal' | 'shopping' | 'health' | 'other'
 * @property {boolean}  completed   - Tamamlanma durumu
 * @property {string}   createdAt   - ISO 8601 formatında oluşturma tarihi
 * @property {string}   dueDate     - ISO 8601 formatında bitiş tarihi (opsiyonel)
 */

/**
 * @typedef {'low' | 'medium' | 'high'} Priority
 */

/**
 * @typedef {'work' | 'personal' | 'shopping' | 'health' | 'other'} Category
 */

/**
 * @typedef {'all' | 'active' | 'completed'} FilterStatus
 */

// ─── Sabitler ────────────────────────────────────────────────────────────────

export const PRIORITY_LEVELS = {
  low: {
    label: 'Düşük',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    border: 'border-emerald-400/20',
    dot: 'bg-emerald-400',
  },
  medium: {
    label: 'Orta',
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
    border: 'border-amber-400/20',
    dot: 'bg-amber-400',
  },
  high: {
    label: 'Yüksek',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/20',
    dot: 'bg-red-400',
  },
}

export const CATEGORIES = {
  work: { label: 'İş', emoji: '💼' },
  personal: { label: 'Kişisel', emoji: '🙋' },
  shopping: { label: 'Alışveriş', emoji: '🛒' },
  health: { label: 'Sağlık', emoji: '💪' },
  other: { label: 'Diğer', emoji: '📌' },
}

export const FILTER_OPTIONS = [
  { value: 'all', label: 'Tümü' },
  { value: 'active', label: 'Aktif' },
  { value: 'completed', label: 'Tamamlanan' },
]

export const SORT_OPTIONS = [
  { value: 'createdAt_desc', label: 'En Yeni' },
  { value: 'createdAt_asc', label: 'En Eski' },
  { value: 'priority_desc', label: 'Öncelik (Yüksek→Düşük)' },
  { value: 'dueDate_asc', label: 'Bitiş Tarihi' },
]

/**
 * Boş/varsayılan görev şablonu oluşturur
 * @returns {Partial<Task>}
 */
export const createEmptyTask = () => ({
  title: '',
  description: '',
  priority: 'medium',
  category: 'personal',
  dueDate: '',
})
