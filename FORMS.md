# Form Builder Implementation

This project includes a fully-functional dynamic form builder using Payload CMS and shadcn/ui components.

## 📋 Overview

The form builder allows ward administrators to create custom forms through the Payload admin panel without writing any code. Forms are rendered on the frontend using React components with full validation and submission handling.

## 🏗️ Architecture

### Backend (Payload CMS)

- **Plugin**: `@payloadcms/plugin-form-builder`
- **Collections**:
  - `forms` - Form definitions with fields, validation, and email settings
  - `form-submissions` - Submitted form data (admin-only access)

### Frontend (Next.js + React)

- **Components**:
  - `CustomFormField` - Maps Payload field types to shadcn/ui inputs
  - `DynamicForm` - Renders complete forms with validation and submission
  - `RichText` - Displays rich text content from Payload
- **Pages**:
  - `/forms` - List all available forms
  - `/forms/[id]` - Display and submit individual forms
- **API Route**:
  - `/api/form-submit` - Handles form submissions

## 🎨 Supported Field Types

| Field Type | UI Component      | Validation             | Notes                       |
| ---------- | ----------------- | ---------------------- | --------------------------- |
| `text`     | Input             | Min length, required   | Standard text input         |
| `textarea` | Textarea          | Min length, required   | Multi-line text             |
| `email`    | Input (email)     | Email format, required | Email validation            |
| `number`   | Input (number)    | Number type, required  | Numeric input               |
| `checkbox` | Checkbox          | Boolean, required      | Must be checked if required |
| `select`   | Select dropdown   | Required selection     | Custom options              |
| `radio`    | Radio group       | Required selection     | Custom options              |
| `date`     | Input (date)      | Date format, required  | HTML5 date picker           |
| `country`  | Select dropdown   | Required               | Pre-populated countries     |
| `state`    | Select dropdown   | Required               | US states                   |
| `message`  | Rich text display | N/A                    | Display-only, no input      |

## 📝 Creating a Form

### 1. Access Admin Panel

Navigate to `http://localhost:3000/admin` and log in.

### 2. Create New Form

1. Go to **Forms** collection
2. Click **Create New**
3. Enter form details:
   - **Title**: Form name (e.g., "Volunteer Signup")
   - **Fields**: Add form fields by clicking "+ Add Field"
   - **Submit Button Label**: Custom button text (optional)
   - **Confirmation Type**: Choose "Message" or "Redirect"
   - **Confirmation Message**: Success message (if using message type)
   - **Emails**: Configure email notifications (optional, for later)

### 3. Add Form Fields

For each field:

- Select **Field Type** (text, email, select, etc.)
- Enter **Name** (unique identifier, e.g., `firstName`)
- Enter **Label** (displayed to users, e.g., "First Name")
- Set **Required** checkbox if needed
- Configure type-specific options (e.g., select options)

### 4. Save and Publish

Click **Save** to create the form.

## 🔗 Accessing Forms

### List All Forms

Navigate to: `http://localhost:3000/forms`

This displays all available forms as clickable cards.

### Direct Form Access

Navigate to: `http://localhost:3000/forms/[id]`

Replace `[id]` with the form's numeric ID (shown in admin panel).

## 📊 Viewing Submissions

1. Log into admin panel at `/admin`
2. Navigate to **Form Submissions** collection
3. View all submissions with:
   - Submission date/time
   - Associated form
   - Submitted data (field/value pairs)

## 🔐 Security

### Built-in Access Control

- ✅ **Public users** can:
  - View form schemas (needed for rendering)
  - Submit forms
- ❌ **Public users** cannot:
  - Read other submissions
  - Update/delete submissions
  - Create or edit forms
  - View email configuration

### Admin-Only Access

- ✅ **Authenticated admins** can:
  - Create, read, update, delete forms
  - View all form submissions
  - Configure email notifications
  - Manage form settings

## 🎯 Ward-Specific Use Cases

### Contact/Inquiry Form

```
Fields:
- Name (text, required)
- Email (email, required)
- Phone (text, optional)
- Message (textarea, required)
```

### Activity RSVP

```
Fields:
- Name (text, required)
- Number of Attendees (number, required)
- Dietary Restrictions (textarea, optional)
- Will Volunteer (checkbox)
```

### Volunteer Signup

```
Fields:
- Name (text, required)
- Email (email, required)
- Availability (select: weekdays/weekends/either)
- Skills (textarea)
```

### Needs Assessment

```
Fields:
- Name (text, required)
- Phone (text, required)
- Type of Need (select: moving/meals/other)
- Description (textarea, required)
- Urgency (radio: immediate/this week/flexible)
```

## 🔧 Customization

### Adding Custom Field Types

Edit `src/components/forms/CustomFormField.tsx` and add a new case in the switch statement.

### Styling Forms

Forms inherit Tailwind theme from `src/app/globals.css`. Modify CSS variables to match ward branding.

### Email Notifications

Configure in Payload admin under form settings (implementation coming in future update).

## 🐛 Troubleshooting

### Forms not appearing

- Verify forms are saved in admin panel
- Check browser console for errors
- Ensure dev server is running

### Submissions failing

- Check API route at `/api/form-submit`
- Verify Payload database connection
- Check server console for errors

### Validation errors

- Ensure required fields are marked in admin
- Check field names are unique
- Verify field types match input data

## 📚 Component Reference

### CustomFormField

```tsx
<CustomFormField control={formMethods.control} field={payloadField} disabled={false} />
```

### DynamicForm

```tsx
<DynamicForm form={formData} onSuccess={() => console.log('Success!')} />
```

## 🚀 Future Enhancements

- Email notification implementation (SMTP setup)
- File upload fields
- Multi-page forms
- Conditional field logic
- Form analytics dashboard
- Export submissions to CSV
