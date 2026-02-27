import { Eye, EyeOff, Star, XCircle } from 'lucide-react'
import type { FormField } from '../types/field'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'
import { useEffect, useMemo, useState } from 'react'
import { Select, MenuItem, FormControl } from '@mui/material'

interface Props {
  fields: FormField[]
}

const INPUT_CLASS =
  'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition'

const ERROR_CLASS =
  'w-full rounded-lg border border-red-300 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition'

type FieldValue = string | string[] | number | dayjs.Dayjs | null

const parseDefaultList = (value?: string) =>
  value
    ? value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    : []

function getInitialValue(field: FormField): FieldValue {
  if (field.type === 'date') {
    return field.defaultValue ? dayjs(field.defaultValue) : null
  }

  if (field.type === 'rating') {
    return field.defaultValue ? Number(field.defaultValue) : 0
  }

  if ((field.type === 'dropdown' || field.type === 'checkbox') && field.multiSelect) {
    return parseDefaultList(field.defaultValue)
  }

  if (field.type === 'dropdown' || field.type === 'checkbox') {
    const defaults = parseDefaultList(field.defaultValue)
    return defaults[0] ?? ''
  }

  return field.defaultValue || ''
}

function PreviewField({
  field,
  value,
  error,
  onChange,
}: {
  field: FormField
  value: FieldValue
  error?: string
  onChange: (value: FieldValue) => void
}) {
  const [showPassword, setShowPassword] = useState(false)
  const ratingValue = typeof value === 'number' ? value : 0
  const [ratingHover, setRatingHover] = useState(0)

  const renderInput = () => {
    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            rows={3}
            placeholder={field.placeholder}
            value={value as string}
            onChange={(e) => onChange(e.target.value)}
            className={`${INPUT_CLASS} resize-y`}
          />
        )
      case 'checkbox':
        if (field.options && field.options.length > 0) {
          const selected = Array.isArray(value) ? value : [value].filter(Boolean)
          return (
            <div className="flex flex-col gap-2">
              {field.options.map((opt, i) => {
                const isChecked = selected.includes(opt)
                return (
                  <label key={i} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name={field.id}
                      value={opt}
                      checked={isChecked}
                      onChange={(e) => {
                        if (field.multiSelect) {
                          const next = e.target.checked
                            ? [...selected, opt]
                            : selected.filter((o) => o !== opt)
                          onChange(next)
                        } else {
                          onChange(e.target.checked ? opt : '')
                        }
                      }}
                      className="w-4 h-4 rounded accent-indigo-500"
                    />
                    <span className="text-sm text-gray-700">{opt}</span>
                  </label>
                )
              })}
            </div>
          )
        }
        return (
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={value === 'true'}
              onChange={(e) => onChange(e.target.checked ? 'true' : '')}
              className="w-4 h-4 rounded accent-indigo-500"
            />
            <span className="text-sm text-gray-700">{field.label}</span>
          </label>
        )
      case 'radio':
        return (
          <div className="flex flex-col gap-2">
            {field.options?.map((opt, i) => (
              <label key={i} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={field.id}
                  value={opt}
                  checked={value === opt}
                  onChange={() => onChange(opt)}
                  className="w-4 h-4 accent-indigo-500"
                />
                <span className="text-sm text-gray-700">{opt}</span>
              </label>
            ))}
          </div>
        )
      case 'dropdown':
        return (
           <FormControl fullWidth size="small">
             <Select
               value={value as string | string[]}
               displayEmpty
               onChange={(e) => onChange(e.target.value as string | string[])}
               multiple={field.multiSelect}
               renderValue={(selected) => {
                 if (!selected || (Array.isArray(selected) && selected.length === 0)) {
                   return <span className="text-gray-400">Select an option</span>
                 }
                 return Array.isArray(selected) ? selected.join(', ') : selected
               }}
               sx={{
                 borderRadius: '0.5rem',
                 '& .MuiOutlinedInput-notchedOutline': {
                   borderColor: '#d1d5db',
                 },
                 '&:hover .MuiOutlinedInput-notchedOutline': {
                   borderColor: '#a5b4fc',
                 },
                 '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                   borderColor: '#818cf8',
                   borderWidth: '2px',
                 },
               }}
             >
               <MenuItem disabled value="">
                 <span className="text-gray-400">Select an option</span>
               </MenuItem>
               {field.options?.map((opt) => (
                 <MenuItem key={opt} value={opt}>
                   {opt}
                 </MenuItem>
               ))}
             </Select>
           </FormControl>
        )
      case 'date':
        return (
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <div className="flex items-center gap-2">
              <DatePicker
                value={value as dayjs.Dayjs | null}
                onChange={(newValue) => onChange(newValue)}
                slotProps={{
                  textField: {
                    size: 'small',
                    fullWidth: true,
                    placeholder: 'MM/DD/YYYY',
                    inputProps: {
                      readOnly: true,
                    },
                  },
                }}
                sx={{
                  '& .MuiPickersLayout-actionBar': {
                    display: 'none',
                  },
                }}
              />
              {value && (
                <button
                  type="button"
                  onClick={() => onChange(null)}
                  className="flex items-center justify-center shrink-0 text-gray-400 hover:text-red-500 transition"
                  title="Clear date"
                >
                  <XCircle size={18} />
                </button>
              )}
            </div>
          </LocalizationProvider>
        )
      case 'rating':
        return (
            <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                      key={star} 
                      type="button" 
                      onClick={() => onChange(star)}
                      onMouseEnter={() => setRatingHover(star)}
                      onMouseLeave={() => setRatingHover(0)}
                      className="transition focus:outline-none"
                    >
                        <Star 
                          size={24} 
                          className={(ratingHover || ratingValue) >= star ? "text-yellow-400 fill-yellow-400" : "text-gray-300"} 
                        />
                    </button>
                ))}
            </div>
        )
      case 'password':
        return (
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder={field.placeholder || field.label}
              value={value as string}
              onChange={(e) => onChange(e.target.value)}
              className={INPUT_CLASS}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        )
      case 'number':
        return (
          <input
            type="number"
            placeholder={field.placeholder || field.label}
            value={value as string}
            onChange={(e) => onChange(e.target.value)}
            className={INPUT_CLASS}
          />
        )
      case 'phone':
        return (
          <input
            type="tel"
            placeholder={field.placeholder || field.label}
            value={value as string}
            onChange={(e) => {
              const filtered = e.target.value.replace(/[^\d+\s\-().]/g, '')
              onChange(filtered)
            }}
            className={error ? ERROR_CLASS : INPUT_CLASS}
          />
        )
      default:
        return (
          <input
            type={field.type}
            placeholder={field.placeholder || field.label}
            value={value as string}
            onChange={(e) => onChange(e.target.value)}
            className={error ? ERROR_CLASS : INPUT_CLASS}
          />
        )
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
        {field.label}
      </label>
      {renderInput()}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

export default function FormPreview({ fields }: Props) {
  const initialValues = useMemo(() => {
    const entries = fields.map((field) => [field.id, getInitialValue(field)])
    return Object.fromEntries(entries) as Record<string, FieldValue>
  }, [fields])

  const [values, setValues] = useState<Record<string, FieldValue>>(initialValues)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)

  useEffect(() => {
    setValues(initialValues)
  }, [initialValues])
  const updateValue = (field: FormField, value: FieldValue) => {
    setValues((prev) => ({ ...prev, [field.id]: value }))

    if (field.type === 'email' && typeof value === 'string') {
      const emailError = value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? 'Enter a valid email address.'
        : ''
      setErrors((prev) => ({ ...prev, [field.id]: emailError }))
    }

    if (field.type === 'phone' && typeof value === 'string') {
      const phoneError = value && !/^\+?[\d\s\-().]{7,15}$/.test(value)
        ? 'Enter a valid phone number.'
        : ''
      setErrors((prev) => ({ ...prev, [field.id]: phoneError }))
    }
  }

  const handleSubmit = () => {
    const missingField = fields.find((field) => {
      const value = values[field.id]

      if (field.type === 'checkbox') {
        if (field.options && field.options.length > 0) {
          const selected = Array.isArray(value) ? value : [value].filter(Boolean)
          return selected.length === 0
        }
        return !value
      }

      if (field.type === 'dropdown') {
        if (field.multiSelect) {
          return Array.isArray(value) ? value.length === 0 : true
        }
        return !value
      }

      if (field.type === 'rating') {
        return !value || value === 0
      }

      if (field.type === 'date') {
        return !value
      }

      return value === '' || value === null || value === undefined
    })

    const hasErrors = Object.values(errors).some(Boolean)

    if (missingField || hasErrors) {
      setFormError('Please fill out all fields correctly before submitting.')
      return
    }

    setFormError(null)

    const submission = fields.reduce<Record<string, unknown>>((acc, field) => {
      const value = values[field.id]

      if (field.type === 'date') {
        acc[field.id] = value ? (value as dayjs.Dayjs).format('YYYY-MM-DD') : ''
      } else if (field.type === 'checkbox') {
        if (field.multiSelect) {
          acc[field.id] = Array.isArray(value) ? value : [value].filter(Boolean)
        } else {
          const selected = Array.isArray(value) ? value[0] : value
          acc[field.id] = selected || ''
        }
      } else if (field.type === 'dropdown') {
        if (field.multiSelect) {
          acc[field.id] = Array.isArray(value) ? value : [value].filter(Boolean)
        } else {
          const selected = Array.isArray(value) ? value[0] : value
          acc[field.id] = selected || ''
        }
      } else if (field.type === 'rating') {
        acc[field.id] = Number(value) || 0
      } else {
        acc[field.id] = value ?? ''
      }

      return acc
    }, {})

    const blob = new Blob([JSON.stringify(submission, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'form-submission.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col items-center py-8">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border border-gray-200 p-8 flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-gray-800 border-b border-gray-100 pb-4 mb-2">
            Form Preview
        </h1>
        
        {fields.length === 0 ? (
           <p className="text-gray-400 text-center py-8">No fields to display.</p>
        ) : (
           <div className="flex flex-col gap-6">
             {fields.map((field) => (
               <PreviewField
                 key={field.id}
                 field={field}
                 value={values[field.id]}
                 error={errors[field.id]}
                 onChange={(value) => updateValue(field, value)}
               />
             ))}
           </div>
        )}
        
        {fields.length > 0 && (
            <div className="pt-4 border-t border-gray-100 mt-2 flex flex-col gap-3">
                {formError && (
                  <p className="text-sm text-red-500 font-medium">{formError}</p>
                )}
                <div className="flex justify-end">
                  <button
                    onClick={handleSubmit}
                    className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition w-full sm:w-auto"
                  >
                    Submit
                  </button>
                </div>
            </div>
        )}
      </div>
    </div>
  )
}
