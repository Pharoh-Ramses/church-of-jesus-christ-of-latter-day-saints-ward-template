import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@/payload.config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { formId, submissionData } = body

    if (!formId || !submissionData) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    const form = await payload.findByID({
      collection: 'forms',
      id: formId,
    })

    if (!form) {
      return NextResponse.json({ error: 'Form not found' }, { status: 404 })
    }

    const submission = await payload.create({
      collection: 'form-submissions',
      data: {
        form: formId,
        submissionData,
      },
    })

    return NextResponse.json(
      {
        success: true,
        submissionId: submission.id,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error('Form submission error:', error)
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'An error occurred while submitting the form',
      },
      { status: 500 },
    )
  }
}
