import {
  Type,
  Hash,
  Mail,
  Lock,
  AlignLeft,
  CheckSquare,
  CircleDot,
  ChevronDown,
  Calendar,
  Phone,
  Link,
  Star,
  LayoutTemplate,
  Plus,
  X,
  XCircle,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'
import type { FormField, FieldType } from '../types/field'
import { OPTION_FIELD_TYPES } from '../types/field'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'

interface Props {
  fields: FormField[]
  onUpdateField: (id: string, changes: Partial<FormField>) => void
  onDeleteField: (id: string) => void
}

const FIELD_META: Record<FieldType, { label: string; icon: React.ReactNode }> = {
  text:     { label: 'Text Input',  icon: <Type size={15} /> },
  number:   { label: 'Number',      icon: <Hash size={15} /> },
  email:    { label: 'Email',       icon: <Mail size={15} /> },
  password: { label: 'Password',    icon: <Lock size={15} /> },
  textarea: { label: 'Textarea',    icon: <AlignLeft size={15} /> },
  checkbox: { label: 'Checkbox',    icon: <CheckSquare size={15} /> },
  radio:    { label: 'Radio',       icon: <CircleDot size={15} /> },
  dropdown: { label: 'Dropdown',    icon: <ChevronDown size={15} /> },
  date:     { label: 'Date',        icon: <Calendar size={15} /> },
  phone:    { label: 'Phone',       icon: <Phone size={15} /> },
  url:      { label: 'URL',         icon: <Link size={15} /> },
  rating:   { label: 'Rating',      icon: <Star size={15} /> },
}

const INPUT_CLASS =
  'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition'

const ERROR_CLASS =
  'w-full rounded-lg border border-red-300 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition'

const isValidEmail = (v: string) =>
  v === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

const isValidPhone = (v: string) =>
  v === '' || /^\+?[\d\s\-().]{7,15}$/.test(v)

/** Per-field Default Value input — handles special cases */
function DefaultValueInput({
  field,
  onUpdateField,
}: {
  field: FormField
  onUpdateField: (id: string, changes: Partial<FormField>) => void
}) {
  const [emailError, setEmailError] = useState(false)
  const [phoneError, setPhoneError] = useState(false)

  const val = field.defaultValue ?? ''

  if (field.type === 'date') {
    return (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <div className="flex items-center gap-2">
          <DatePicker
            value={val ? dayjs(val) : null}
            onChange={(newValue) => {
              const formattedDate = newValue ? newValue.format('YYYY-MM-DD') : ''
              onUpdateField(field.id, { defaultValue: formattedDate })
            }}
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
          {val && (
            <button
              type="button"
              onClick={() => onUpdateField(field.id, { defaultValue: '' })}
              className="flex items-center justify-center shrink-0 text-gray-400 hover:text-red-500 transition"
              title="Clear date"
            >
              <XCircle size={18} />
            </button>
          )}
        </div>
      </LocalizationProvider>
    )
  }

  if (field.type === 'number') {
    return (
      <input
        type="number"
        value={val}
        onChange={(e) => onUpdateField(field.id, { defaultValue: e.target.value })}
        placeholder="Pre-filled number (optional)"
        className={INPUT_CLASS}
      />
    )
  }

  if (field.type === 'email') {
    return (
      <div className="flex flex-col gap-1">
        <input
          type="text"
          value={val}
          onChange={(e) => {
            const v = e.target.value
            setEmailError(!isValidEmail(v))
            onUpdateField(field.id, { defaultValue: v })
          }}
          placeholder="default@example.com (optional)"
          className={emailError ? ERROR_CLASS : INPUT_CLASS}
        />
        {emailError && (
          <p className="text-xs text-red-500">Enter a valid email address.</p>
        )}
      </div>
    )
  }

  if (field.type === 'textarea') {
    return (
      <textarea
        value={val}
        rows={3}
        onChange={(e) => onUpdateField(field.id, { defaultValue: e.target.value })}
        placeholder="Pre-filled text (optional)"
        className={`${INPUT_CLASS} resize-y`}
      />
    )
  }

  if (field.type === 'phone') {
    return (
      <div className="flex flex-col gap-1">
        <input
          type="tel"
          value={val}
          onChange={(e) => {
            // allow only digits, +, spaces, hyphens, dots, parentheses
            const v = e.target.value.replace(/[^\d+\s\-().]/g, '')
            setPhoneError(!isValidPhone(v))
            onUpdateField(field.id, { defaultValue: v })
          }}
          placeholder="+1 (555) 000-0000 (optional)"
          className={phoneError ? ERROR_CLASS : INPUT_CLASS}
        />
        {phoneError && (
          <p className="text-xs text-red-500">Enter a valid phone number (7–15 digits).</p>
        )}
      </div>
    )
  }

  // All other types — plain text input
  return (
    <input
      type="text"
      value={val}
      onChange={(e) => onUpdateField(field.id, { defaultValue: e.target.value })}
      placeholder="Pre-filled value (optional)"
      className={INPUT_CLASS}
    />
  )
}

function FieldCardBody({
  field,
  index,
  hasOptions,
  meta,
  onUpdateField,
  onDeleteField,
  onAddOption,
  onRemoveOption,
  onOptionChange,
}: {
  field: FormField
  index: number
  hasOptions: boolean
  meta: { label: string; icon: React.ReactNode }
  onUpdateField: (id: string, changes: Partial<FormField>) => void
  onDeleteField: (id: string) => void
  onAddOption: (field: FormField) => void
  onRemoveOption: (field: FormField, index: number) => void
  onOptionChange: (field: FormField, index: number, value: string) => void
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Card header */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100 bg-gray-50">
        <span className="flex items-center justify-center w-6 h-6 rounded-md bg-indigo-100 text-indigo-500">
          {meta.icon}
        </span>
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
          {meta.label}
        </span>
        <span className="ml-auto text-xs font-semibold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full">
          #{index + 1}
        </span>
        <button
          onClick={() => onDeleteField(field.id)}
          className="ml-2 p-1 rounded text-red-500 hover:bg-red-50 transition"
          title="Delete field"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Card body */}
      <div className="px-5 py-4 flex flex-col gap-4">

        {/* Field Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-500">Field Name</label>
          <input
            type="text"
            value={field.label}
            onChange={(e) => onUpdateField(field.id, { label: e.target.value })}
            placeholder="e.g. Full Name"
            className={INPUT_CLASS}
          />
        </div>

        {/* Options — only for checkbox / radio / dropdown */}
        {hasOptions && (
          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-gray-500">Options</label>
            <div className="flex flex-col gap-2">
              {(field.options ?? []).map((opt, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => onOptionChange(field, i, e.target.value)}
                    placeholder={`Option ${i + 1}`}
                    className={INPUT_CLASS}
                  />
                  <button
                    onClick={() => onRemoveOption(field, i)}
                    className="flex items-center justify-center w-7 h-7 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-50 transition shrink-0"
                    title="Remove option"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() => onAddOption(field)}
              className="flex items-center gap-1.5 text-xs text-indigo-500 hover:text-indigo-700 font-medium mt-1 w-fit transition"
            >
              <Plus size={13} /> Add option
            </button>
          </div>
        )}

        {/* Multi-select toggle — only for checkbox and dropdown */}
        {(field.type === 'checkbox' || field.type === 'dropdown') && (
          <label className="flex items-center gap-2 cursor-pointer w-fit">
            <input
              type="checkbox"
              checked={field.multiSelect ?? false}
              onChange={(e) => onUpdateField(field.id, { multiSelect: e.target.checked })}
              className="w-4 h-4 rounded accent-indigo-500"
            />
            <span className="text-xs font-medium text-gray-500">Allow multiple selections</span>
          </label>
        )}

        {/* Default Value — smart per field type */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-gray-500">
            Default Value
            {(field.type === 'checkbox' || field.type === 'dropdown') && field.multiSelect && (
              <span className="ml-1 font-normal text-gray-400">(comma-separated for multiple)</span>
            )}
          </label>
          <DefaultValueInput field={field} onUpdateField={onUpdateField} />
        </div>

      </div>
    </div>
  )
}

export default function FormBuilder({ fields, onUpdateField, onDeleteField }: Props) {
  const isOptionField = (type: FieldType) => OPTION_FIELD_TYPES.includes(type)

  const handleOptionChange = (field: FormField, index: number, value: string) => {
    const updated = [...(field.options ?? [])]
    updated[index] = value
    onUpdateField(field.id, { options: updated })
  }

  const handleAddOption = (field: FormField) => {
    const updated = [...(field.options ?? []), `Option ${(field.options?.length ?? 0) + 1}`]
    onUpdateField(field.id, { options: updated })
  }

  const handleRemoveOption = (field: FormField, index: number) => {
    const updated = (field.options ?? []).filter((_, i) => i !== index)
    onUpdateField(field.id, { options: updated })
  }

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-2xl flex flex-col gap-4">
        {/* Empty state */}
        {fields.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-gray-300">
            <LayoutTemplate size={48} strokeWidth={1.2} />
            <p className="mt-4 text-sm">No fields yet — add one from the sidebar.</p>
          </div>
        )}

        {/* Field cards */}
        {fields.length > 0 && (
          <div className="flex flex-col gap-4">
            {fields.map((field, index) => (
              <FieldCardBody
                key={field.id}
                field={field}
                index={index}
                hasOptions={isOptionField(field.type)}
                meta={FIELD_META[field.type]}
                onUpdateField={onUpdateField}
                onDeleteField={onDeleteField}
                onAddOption={handleAddOption}
                onRemoveOption={handleRemoveOption}
                onOptionChange={handleOptionChange}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
