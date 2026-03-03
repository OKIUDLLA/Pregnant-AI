import { useState, useRef } from 'react'
import { usePregnancyWeek } from '@/hooks/usePregnancyWeek'
import { useToast } from '@/hooks/useToast'
import { generateId, formatDateCz } from '@/lib/pregnancyUtils'
import { Camera, Image, Trash2, Plus, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface PhotoEntry {
  id: string
  date: string
  week: number
  imageData: string
  note: string
}

interface PhotoStore {
  photos: PhotoEntry[]
  addPhoto: (photo: PhotoEntry) => void
  deletePhoto: (id: string) => void
}

const usePhotoStore = create<PhotoStore>()(
  persist(
    (set) => ({
      photos: [],
      addPhoto: (photo) =>
        set((state) => ({ photos: [...state.photos, photo] })),
      deletePhoto: (id) =>
        set((state) => ({ photos: state.photos.filter((p) => p.id !== id) })),
    }),
    { name: 'pregnant-ai-photos' }
  )
)

export function PhotoDiaryPage() {
  const photos = usePhotoStore((s) => s.photos)
  const addPhoto = usePhotoStore((s) => s.addPhoto)
  const deletePhoto = usePhotoStore((s) => s.deletePhoto)
  const { currentWeek } = usePregnancyWeek()
  const { showToast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [note, setNote] = useState('')
  const [preview, setPreview] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoEntry | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const sortedPhotos = [...photos].sort((a, b) => a.week - b.week)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      showToast('Foto je příliš velké (max 5 MB)', 'error')
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = document.createElement('img')
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const maxSize = 800
        let { width, height } = img

        if (width > height) {
          if (width > maxSize) {
            height = (height * maxSize) / width
            width = maxSize
          }
        } else {
          if (height > maxSize) {
            width = (width * maxSize) / height
            height = maxSize
          }
        }

        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')!
        ctx.drawImage(img, 0, 0, width, height)
        setPreview(canvas.toDataURL('image/jpeg', 0.8))
      }
      img.src = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const handleSave = () => {
    if (!preview) return

    addPhoto({
      id: generateId(),
      date: new Date().toISOString().split('T')[0],
      week: currentWeek,
      imageData: preview,
      note,
    })

    setPreview(null)
    setNote('')
    setShowForm(false)
    showToast('Foto uloženo do deníku')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleDelete = (id: string) => {
    deletePhoto(id)
    setDeleteConfirm(null)
    setSelectedPhoto(null)
    showToast('Foto smazáno', 'info')
  }

  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Foto deník</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="p-2 rounded-lg bg-primary-50 dark:bg-primary-900/30 text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-800 transition-colors"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </button>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        Zachyťte svou cestu těhotenstvím. Fotky jsou uloženy lokálně ve vašem prohlížeči.
      </p>

      {/* Add photo form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700 space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileSelect}
                className="hidden"
              />

              {!preview ? (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full aspect-square max-h-64 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center gap-3 hover:border-primary-400 transition-colors"
                >
                  <Camera className="w-10 h-10 text-gray-400" />
                  <span className="text-sm text-gray-500 dark:text-gray-400">Vybrat nebo vyfotit</span>
                </button>
              ) : (
                <div className="relative">
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full aspect-square object-cover rounded-xl"
                  />
                  <button
                    onClick={() => {
                      setPreview(null)
                      if (fileInputRef.current) fileInputRef.current.value = ''
                    }}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <Camera className="w-4 h-4" />
                <span>{currentWeek}. týden</span>
              </div>

              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Poznámka (nepovinné)..."
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm text-gray-800 dark:text-gray-200 focus:border-primary-400 outline-none"
              />

              <button
                onClick={handleSave}
                disabled={!preview}
                className="w-full py-3 rounded-xl bg-primary-500 text-white font-medium disabled:opacity-40"
              >
                Uložit foto
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Photo gallery */}
      {sortedPhotos.length === 0 && !showForm && (
        <div className="text-center py-12">
          <Image className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Zatím žádné fotky</p>
          <p className="text-gray-400 dark:text-gray-500 text-xs">Přidejte svoji první fotku z těhotenství</p>
        </div>
      )}

      {sortedPhotos.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {sortedPhotos.map((photo) => (
            <motion.button
              key={photo.id}
              layout
              onClick={() => setSelectedPhoto(photo)}
              className="relative group rounded-xl overflow-hidden shadow-sm border border-primary-100 dark:border-gray-700"
            >
              <img
                src={photo.imageData}
                alt={`Týden ${photo.week}`}
                className="w-full aspect-square object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                <p className="text-white text-sm font-bold">{photo.week}. týden</p>
                {photo.note && (
                  <p className="text-white/80 text-xs truncate">{photo.note}</p>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {/* Photo viewer modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/90 flex flex-col"
            onClick={() => {
              setSelectedPhoto(null)
              setDeleteConfirm(null)
            }}
          >
            <div className="flex items-center justify-between p-4">
              <div className="text-white">
                <p className="font-bold">{selectedPhoto.week}. týden</p>
                <p className="text-sm text-white/70">{formatDateCz(selectedPhoto.date)}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    if (deleteConfirm === selectedPhoto.id) {
                      handleDelete(selectedPhoto.id)
                    } else {
                      setDeleteConfirm(selectedPhoto.id)
                    }
                  }}
                  className={`p-2 rounded-lg ${
                    deleteConfirm === selectedPhoto.id
                      ? 'bg-red-500 text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    setSelectedPhoto(null)
                    setDeleteConfirm(null)
                  }}
                  className="p-2 text-white/70 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div
              className="flex-1 flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedPhoto.imageData}
                alt={`Týden ${selectedPhoto.week}`}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
            {selectedPhoto.note && (
              <div className="p-4 text-center">
                <p className="text-white/80 text-sm">{selectedPhoto.note}</p>
              </div>
            )}
            {/* Navigation */}
            {sortedPhotos.length > 1 && (
              <div className="flex justify-center gap-4 p-4" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => {
                    const idx = sortedPhotos.findIndex((p) => p.id === selectedPhoto.id)
                    if (idx > 0) setSelectedPhoto(sortedPhotos[idx - 1])
                  }}
                  className="p-2 rounded-full bg-white/10 text-white disabled:opacity-30"
                  disabled={sortedPhotos.findIndex((p) => p.id === selectedPhoto.id) === 0}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-white/60 text-sm self-center">
                  {sortedPhotos.findIndex((p) => p.id === selectedPhoto.id) + 1} / {sortedPhotos.length}
                </span>
                <button
                  onClick={() => {
                    const idx = sortedPhotos.findIndex((p) => p.id === selectedPhoto.id)
                    if (idx < sortedPhotos.length - 1) setSelectedPhoto(sortedPhotos[idx + 1])
                  }}
                  className="p-2 rounded-full bg-white/10 text-white disabled:opacity-30"
                  disabled={sortedPhotos.findIndex((p) => p.id === selectedPhoto.id) === sortedPhotos.length - 1}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
