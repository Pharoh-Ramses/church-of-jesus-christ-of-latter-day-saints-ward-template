'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form as FormWrapper } from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import CustomFormField from './CustomFormField'
import { RichText } from '@/components/payload/RichText'
import type { Form } from '@/payload-types'
import { buildFormSchema, buildDefaultValues, formatSubmissionData } from '@/lib/form-utils'

interface DynamicFormProps {
  form: Form
  onSuccess?: () => void
}

export default function DynamicForm({ form, onSuccess }: DynamicFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const schema = buildFormSchema(form.fields || [])
  const defaultValues = buildDefaultValues(form.fields || [])

  const formMethods = useForm({
    resolver: zodResolver(schema),
    defaultValues,
  })

  const onSubmit = async (data: any) => {
    setIsSubmitting(true)
    setSubmitError(null)
    setSubmitSuccess(false)

    try {
      const submissionData = formatSubmissionData(form.fields || [], data)

      const response = await fetch('/api/form-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formId: form.id,
          submissionData,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to submit form')
      }

      setSubmitSuccess(true)
      formMethods.reset()

      if (form.confirmationType === 'redirect' && form.redirect?.url) {
        window.location.href = form.redirect.url
      }

      if (onSuccess) {
        onSuccess()
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitSuccess && form.confirmationType === 'message') {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-900 mb-2">
            Form Submitted Successfully!
          </h3>
          {form.confirmationMessage && (
            <RichText content={form.confirmationMessage} className="text-green-800" />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <FormWrapper {...formMethods}>
        <form onSubmit={formMethods.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-6">
            {form.fields?.map((field) => (
              <CustomFormField
                key={field.id}
                control={formMethods.control}
                field={field}
                disabled={isSubmitting}
              />
            ))}
          </div>

          {submitError && (
            <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
              <p className="text-destructive text-sm">{submitError}</p>
            </div>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full" size="lg">
            {isSubmitting ? 'Submitting...' : form.submitButtonLabel || 'Submit'}
          </Button>
        </form>
      </FormWrapper>
    </div>
  )
}
