import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@/payload.config'
import DynamicForm from '@/components/forms/DynamicForm'
import type { Metadata } from 'next'

interface FormPageProps {
  params: Promise<{
    id: string
  }>
}

export async function generateMetadata({ params }: FormPageProps): Promise<Metadata> {
  const { id } = await params
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  try {
    const form = await payload.findByID({
      collection: 'forms',
      id: parseInt(id),
    })

    return {
      title: `${form.title} | Ward Forms`,
      description: `Submit the ${form.title} form`,
    }
  } catch {
    return {
      title: 'Form Not Found',
    }
  }
}

export default async function FormPage({ params }: FormPageProps) {
  const { id } = await params
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  let form
  try {
    form = await payload.findByID({
      collection: 'forms',
      id: parseInt(id),
    })
  } catch {
    notFound()
  }

  if (!form) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">{form.title}</h1>
          {form.fields?.some((field) => field.blockType === 'message') && (
            <p className="text-muted-foreground">Please fill out the form below.</p>
          )}
        </div>

        <DynamicForm form={form} />
      </div>
    </div>
  )
}
