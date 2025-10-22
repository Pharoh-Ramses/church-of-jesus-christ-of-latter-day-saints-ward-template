import { z } from 'zod'
import type { Form } from '@/payload-types'

type FormField = NonNullable<Form['fields']>[number]

export function buildFormSchema(fields: FormField[]) {
  const schemaFields: Record<string, z.ZodTypeAny> = {}

  fields.forEach((field) => {
    if (field.blockType === 'message') {
      return
    }

    if (!('name' in field)) {
      return
    }

    const fieldName = field.name
    const isRequired = 'required' in field ? field.required : false

    switch (field.blockType) {
      case 'text':
      case 'textarea':
        schemaFields[fieldName] = isRequired
          ? z.string().min(1, 'This field is required')
          : z.string().optional()
        break

      case 'email':
        schemaFields[fieldName] = isRequired
          ? z.string().min(1, 'Email is required').email({ message: 'Invalid email address' })
          : z.string().email({ message: 'Invalid email address' }).optional().or(z.literal(''))
        break

      case 'number':
        schemaFields[fieldName] = isRequired
          ? z.coerce.number({ message: 'This field is required' })
          : z.coerce.number().optional()
        break

      case 'checkbox':
        schemaFields[fieldName] = isRequired
          ? z.boolean().refine((val) => val === true, {
              message: 'This field must be checked',
            })
          : z.boolean().optional()
        break

      case 'select':
      case 'radio':
      case 'country':
      case 'state':
        schemaFields[fieldName] = isRequired
          ? z.string().min(1, 'Please select an option')
          : z.string().optional()
        break

      case 'date':
        schemaFields[fieldName] = isRequired
          ? z.string().min(1, 'Date is required')
          : z.string().optional()
        break

      default:
        schemaFields[fieldName] = z.any().optional()
    }
  })

  return z.object(schemaFields)
}

export function buildDefaultValues(fields: FormField[]): Record<string, any> {
  const defaultValues: Record<string, any> = {}

  fields.forEach((field) => {
    if (field.blockType === 'message') {
      return
    }

    if (!('name' in field)) {
      return
    }

    const fieldName = field.name

    switch (field.blockType) {
      case 'text':
      case 'textarea':
      case 'email':
        if ('defaultValue' in field && field.defaultValue) {
          defaultValues[fieldName] = field.defaultValue
        } else {
          defaultValues[fieldName] = ''
        }
        break

      case 'number':
        if ('defaultValue' in field && field.defaultValue !== null) {
          defaultValues[fieldName] = field.defaultValue
        } else {
          defaultValues[fieldName] = undefined
        }
        break

      case 'checkbox':
        if ('defaultValue' in field) {
          defaultValues[fieldName] = field.defaultValue || false
        } else {
          defaultValues[fieldName] = false
        }
        break

      case 'select':
      case 'radio':
        if ('defaultValue' in field && field.defaultValue) {
          defaultValues[fieldName] = field.defaultValue
        } else {
          defaultValues[fieldName] = ''
        }
        break

      case 'date':
        if ('defaultValue' in field && field.defaultValue) {
          defaultValues[fieldName] = field.defaultValue
        } else {
          defaultValues[fieldName] = ''
        }
        break

      case 'country':
      case 'state':
        defaultValues[fieldName] = ''
        break

      default:
        defaultValues[fieldName] = ''
    }
  })

  return defaultValues
}

export function formatSubmissionData(
  fields: FormField[],
  formData: Record<string, any>,
): Array<{ field: string; value: string }> {
  const submissionData: Array<{ field: string; value: string }> = []

  fields.forEach((field) => {
    if (field.blockType === 'message') {
      return
    }

    if (!('name' in field)) {
      return
    }

    const fieldName = field.name
    const value = formData[fieldName]

    if (value !== undefined && value !== null) {
      submissionData.push({
        field: fieldName,
        value: String(value),
      })
    }
  })

  return submissionData
}
