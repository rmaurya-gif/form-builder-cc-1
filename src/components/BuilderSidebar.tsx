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
  Plus,
} from 'lucide-react'
import type { FormField, FieldType } from '../types/field'

interface Props {
  onAddField: (field: FormField) => void
}

interface FieldDef {
  type: FieldType
  label: string
  description: string
  icon: React.ReactNode
  defaults: Partial<FormField>
}

const FIELD_DEFS: FieldDef[] = [
  {
    type: 'text',
    label: 'Text Input',
    description: 'Single-line text field',
    icon: <Type size={17} />,
    defaults: { label: 'Text Input', placeholder: 'Type something…' },
  },
  {
    type: 'number',
    label: 'Number',
    description: 'Numeric input field',
    icon: <Hash size={17} />,
    defaults: { label: 'Number', placeholder: 'Enter a number…' },
  },
  {
    type: 'email',
    label: 'Email',
    description: 'Email address field',
    icon: <Mail size={17} />,
    defaults: { label: 'Email', placeholder: 'you@example.com' },
  },
  {
    type: 'password',
    label: 'Password',
    description: 'Masked password field',
    icon: <Lock size={17} />,
    defaults: { label: 'Password', placeholder: 'Enter password…' },
  },
  {
    type: 'textarea',
    label: 'Textarea',
    description: 'Multi-line text area',
    icon: <AlignLeft size={17} />,
    defaults: { label: 'Message', placeholder: 'Write here…' },
  },
  {
    type: 'checkbox',
    label: 'Checkbox',
    description: 'Multiple choice checkboxes',
    icon: <CheckSquare size={17} />,
    defaults: { label: 'Choose options', options: ['Option 1', 'Option 2'] },
  },
  {
    type: 'radio',
    label: 'Radio',
    description: 'Single choice radio buttons',
    icon: <CircleDot size={17} />,
    defaults: { label: 'Select one', options: ['Option 1', 'Option 2'] },
  },
  {
    type: 'dropdown',
    label: 'Dropdown',
    description: 'Select from a dropdown list',
    icon: <ChevronDown size={17} />,
    defaults: { label: 'Select', options: ['Option 1', 'Option 2'] },
  },
  {
    type: 'date',
    label: 'Date',
    description: 'Date picker field',
    icon: <Calendar size={17} />,
    defaults: { label: 'Date' },
  },
  {
    type: 'phone',
    label: 'Phone',
    description: 'Phone number field',
    icon: <Phone size={17} />,
    defaults: { label: 'Phone', placeholder: '+1 (555) 000-0000' },
  },
  {
    type: 'url',
    label: 'URL',
    description: 'Website / link field',
    icon: <Link size={17} />,
    defaults: { label: 'Website', placeholder: 'https://example.com' },
  },
  {
    type: 'rating',
    label: 'Rating',
    description: 'Star rating selector',
    icon: <Star size={17} />,
    defaults: { label: 'Rating' },
  },
]

export default function BuilderSidebar({ onAddField }: Props) {
  const handleAdd = (def: FieldDef) => {
    const newField: FormField = {
      id: crypto.randomUUID(),
      type: def.type,
      label: def.defaults.label ?? def.label,
      placeholder: def.defaults.placeholder,
      options: def.defaults.options,
    }
    onAddField(newField)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Sidebar header */}
      <div className="px-5 py-4 border-b border-gray-100">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
          Field Types
        </p>
      </div>

      {/* Field palette */}
      <div className="p-4 flex flex-col gap-2 overflow-y-auto">
        {FIELD_DEFS.map((def) => (
          <button
            key={def.type}
            onClick={() => handleAdd(def)}
            className="flex items-center gap-3 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-left shadow-sm hover:border-indigo-400 hover:shadow-md transition-all group cursor-pointer"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-indigo-50 text-indigo-500 group-hover:bg-indigo-100 transition-colors shrink-0">
              {def.icon}
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-700">{def.label}</p>
              <p className="text-xs text-gray-400">{def.description}</p>
            </div>
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-500 group-hover:bg-indigo-200 transition-colors shrink-0">
              <Plus size={14} />
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
