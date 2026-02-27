import { useState } from 'react'
import './App.css'
import BuilderSidebar from './components/BuilderSidebar'
import FormBuilder from './components/FormBuilder'
import FormPreview from './components/FormPreview'
import type { FormField } from './types/field'
import { Eye, Edit3 } from 'lucide-react'

function App() {
  const [fields, setFields] = useState<FormField[]>([])
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addField = (field: FormField) => {
    setFields((prev) => [...prev, field])
  }

  const updateField = (id: string, changes: Partial<FormField>) => {
    setFields((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...changes } : f))
    )
  }

  const deleteField = (id: string) => {
    setFields((prev) => prev.filter((f) => f.id !== id))
  }

  const togglePreview = () => {
    if (isPreviewMode) {
      setIsPreviewMode(false)
      setError(null)
      return
    }

    // Validation
    const emptyLabel = fields.find((f) => !f.label.trim())
    if (emptyLabel) {
      setError(`Field "${emptyLabel.label || 'Untitled'}" has an empty name.`)
      return
    }

    const emptyOption = fields.find(
      (f) =>
        (f.type === 'checkbox' || f.type === 'radio' || f.type === 'dropdown') &&
        (f.options?.some((opt) => !opt.trim()) || f.options?.length === 0)
    )
    if (emptyOption) {
      setError(`Field "${emptyOption.label}" has empty options.`)
      return
    }

    setIsPreviewMode(true)
    setError(null)
  }

  return (
    <div className="flex h-screen w-screen bg-gray-100 overflow-hidden">
      {/* Top header bar */}
      <div className="fixed top-0 left-0 right-0 h-14 bg-white border-b border-gray-200 flex items-center px-6 z-10 shadow-sm justify-between">
        <span className="text-lg font-semibold text-gray-800 tracking-tight">
          Form Builder
        </span>
        <div className="flex items-center gap-4">
          {error && <span className="text-sm text-red-500 font-medium">{error}</span>}
          <button
            onClick={togglePreview}
            className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-medium transition text-sm"
          >
            {isPreviewMode ? (
              <>
                <Edit3 size={16} /> Edit Mode
              </>
            ) : (
              <>
                <Eye size={16} /> Preview Mode
              </>
            )}
          </button>
        </div>
      </div>

      {/* Below header: sidebar + main */}
      <div className="flex w-full h-full pt-14">
        {!isPreviewMode && (
          <aside className="w-72 shrink-0 bg-white border-r border-gray-200 h-full overflow-y-auto">
            <BuilderSidebar onAddField={addField} />
          </aside>
        )}

        <main className="flex-1 h-full overflow-y-auto bg-gray-100 p-8">
          {isPreviewMode ? (
            <FormPreview fields={fields} />
          ) : (
            <FormBuilder
              fields={fields}
              onUpdateField={updateField}
              onDeleteField={deleteField}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
