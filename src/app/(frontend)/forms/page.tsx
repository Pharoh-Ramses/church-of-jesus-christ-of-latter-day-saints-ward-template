import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Forms | Ward Website',
  description: 'Browse and submit ward forms',
}

export default async function FormsPage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const { docs: forms } = await payload.find({
    collection: 'forms',
    limit: 100,
    sort: '-createdAt',
  })

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Ward Forms</h1>
          <p className="text-muted-foreground">
            Browse and submit forms for ward activities, volunteer opportunities, and more.
          </p>
        </div>

        {forms.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No forms are currently available.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {forms.map((form) => (
              <Link
                key={form.id}
                href={`/forms/${form.id}`}
                className="block p-6 bg-card border border-border rounded-lg hover:border-primary hover:shadow-md transition-all"
              >
                <h2 className="text-xl font-semibold text-foreground mb-2">{form.title}</h2>
                <p className="text-sm text-muted-foreground">
                  {form.fields?.length || 0} field{form.fields?.length !== 1 ? 's' : ''}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
