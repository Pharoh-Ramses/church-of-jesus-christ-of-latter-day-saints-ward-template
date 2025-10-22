'use client'

import type { Control } from 'react-hook-form'
import type { PayloadFormField } from '@/lib/form-field-types'
import { US_STATES, COUNTRIES } from '@/lib/form-field-types'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { RichText } from '@/components/payload/RichText'

interface CustomFormFieldProps {
  control: Control<any>
  field: PayloadFormField
  disabled?: boolean
}

const RenderField = ({
  formField,
  payloadField,
  disabled,
}: {
  formField: any
  payloadField: PayloadFormField
  disabled?: boolean
}) => {
  const blockType = payloadField.blockType

  switch (blockType) {
    case 'text':
      return (
        <FormControl>
          <Input
            {...formField}
            placeholder={
              'label' in payloadField && payloadField.label ? payloadField.label : undefined
            }
            disabled={disabled}
            className="border-input"
          />
        </FormControl>
      )

    case 'textarea':
      return (
        <FormControl>
          <Textarea
            {...formField}
            placeholder={
              'label' in payloadField && payloadField.label ? payloadField.label : undefined
            }
            disabled={disabled}
            className="border-input min-h-[100px]"
          />
        </FormControl>
      )

    case 'email':
      return (
        <FormControl>
          <Input
            {...formField}
            type="email"
            placeholder={
              'label' in payloadField && payloadField.label ? payloadField.label : undefined
            }
            disabled={disabled}
            className="border-input"
          />
        </FormControl>
      )

    case 'number':
      return (
        <FormControl>
          <Input
            {...formField}
            type="number"
            placeholder={
              'label' in payloadField && payloadField.label ? payloadField.label : undefined
            }
            disabled={disabled}
            className="border-input"
          />
        </FormControl>
      )

    case 'checkbox':
      return (
        <FormControl>
          <div className="flex items-center gap-2">
            <Checkbox
              checked={formField.value}
              onCheckedChange={formField.onChange}
              disabled={disabled}
            />
            <Label className="cursor-pointer font-normal">
              {'label' in payloadField && payloadField.label}
            </Label>
          </div>
        </FormControl>
      )

    case 'select':
      if (payloadField.blockType === 'select') {
        return (
          <FormControl>
            <Select onValueChange={formField.onChange} defaultValue={formField.value}>
              <SelectTrigger className="border-input">
                <SelectValue
                  placeholder={
                    payloadField.placeholder || 'label' in payloadField
                      ? payloadField.label
                      : 'Select...'
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {payloadField.options?.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormControl>
        )
      }
      return null

    case 'radio':
      if (payloadField.blockType === 'radio') {
        return (
          <FormControl>
            <RadioGroup
              onValueChange={formField.onChange}
              defaultValue={formField.value}
              className="flex flex-col space-y-2"
            >
              {payloadField.options?.map((option) => (
                <div key={option.value} className="flex items-center gap-2">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="cursor-pointer font-normal">
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </FormControl>
        )
      }
      return null

    case 'date':
      return (
        <FormControl>
          <Input {...formField} type="date" disabled={disabled} className="border-input" />
        </FormControl>
      )

    case 'country':
      return (
        <FormControl>
          <Select onValueChange={formField.onChange} defaultValue={formField.value}>
            <SelectTrigger className="border-input">
              <SelectValue placeholder="Select country..." />
            </SelectTrigger>
            <SelectContent>
              {COUNTRIES.map((country) => (
                <SelectItem key={country.value} value={country.value}>
                  {country.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormControl>
      )

    case 'state':
      return (
        <FormControl>
          <Select onValueChange={formField.onChange} defaultValue={formField.value}>
            <SelectTrigger className="border-input">
              <SelectValue placeholder="Select state..." />
            </SelectTrigger>
            <SelectContent>
              {US_STATES.map((state) => (
                <SelectItem key={state.value} value={state.value}>
                  {state.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormControl>
      )

    case 'message':
      if (payloadField.blockType === 'message') {
        return (
          <div className="p-4 bg-muted rounded-md border">
            <RichText content={payloadField.message} />
          </div>
        )
      }
      return null

    default:
      return null
  }
}

const CustomFormField = ({ control, field: payloadField, disabled }: CustomFormFieldProps) => {
  const fieldName = 'name' in payloadField ? payloadField.name : ''
  const fieldLabel = 'label' in payloadField ? payloadField.label : ''
  const isRequired = 'required' in payloadField ? payloadField.required : false
  const isCheckbox = payloadField.blockType === 'checkbox'
  const isMessage = payloadField.blockType === 'message'

  if (isMessage) {
    return <RenderField formField={null} payloadField={payloadField} disabled={disabled} />
  }

  return (
    <FormField
      control={control}
      name={fieldName}
      render={({ field: formField }) => (
        <FormItem className="flex-1">
          {!isCheckbox && fieldLabel && (
            <FormLabel>
              {fieldLabel}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </FormLabel>
          )}

          <RenderField formField={formField} payloadField={payloadField} disabled={disabled} />

          <FormMessage />
        </FormItem>
      )}
    />
  )
}

export default CustomFormField
