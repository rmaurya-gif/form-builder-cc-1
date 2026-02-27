export type FieldType =
  | 'text'
  | 'number'
  | 'email'
  | 'password'
  | 'textarea'
  | 'checkbox'
  | 'radio'
  | 'dropdown'
  | 'date'
  | 'phone'
  | 'url'
  | 'rating'

/** Fields that support a list of selectable options */
export const OPTION_FIELD_TYPES: FieldType[] = ['checkbox', 'radio', 'dropdown']

export interface FormField {
  id: string
  type: FieldType
  label: string
  placeholder?: string
  defaultValue?: string
  /** Option entries for checkbox / radio / dropdown */
  options?: string[]
  /** Whether checkbox / dropdown allows multiple selections */
  multiSelect?: boolean
}
