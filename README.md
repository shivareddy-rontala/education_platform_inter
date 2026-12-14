# Education platform

The root npm workspace contains two Vite apps and shared UI, layout and form packages.

| Folder | Purpose | Start from the root |
| --- | --- | --- |
| `apps/college-os` | Course catalog with local sample data and browser bookmarks | `npm run dev` |
| `apps/ui-playground` | Interactive examples of the shared components | `npm run dev:ui` |
| `packages/ui` | CustomButton, shadcn Button, Input, Card, Badge, theme and utilities | Imported directly by both apps |
| `packages/layout` | Application shell, sidebar, page header, summary cards and playground layout | Imported by both apps |
| `packages/forms` | Shared form controls, React Hook Form, Zod, and the course form hook and schema | Imported by both apps |

Use Node 22.23 or a compatible newer version. Run `npm ci` once in the root on a fresh checkout. Start each app in its own terminal and open the local URL printed by Vite. The apps can run separately.

Run `npm run typecheck` to check all workspaces. Run `npm run build` to type-check and build both apps. Each app produces its own `dist/` folder.

In College OS, select **Add course** in the catalog. The [dialog](apps/college-os/src/AddCourseDialog.tsx) imports `useCourseForm` from `@workspace/forms`. The [shared schema](packages/forms/src/course.ts) trims and validates the title, code and instructor. Submitting valid data logs the object to the browser console and closes the dialog. The sample catalog stays unchanged.

## Use the library in another app

1. Create a React + TypeScript Vite app under `apps/`. Give it a unique package name and add `"@workspace/ui": "*"` to its dependencies. Run `npm install` at the root to link it.
2. Configure Tailwind CSS v4 with `@tailwindcss/vite` as shown in [the playground Vite config](apps/ui-playground/vite.config.ts).
3. Import the shared theme after Tailwind in the app's CSS entry file. The theme includes a Tailwind source directive for the shared components.

```css
@import "tailwindcss";
@import "@workspace/ui/globals.css";
```

4. Import components from the package in your TSX files.

```tsx
import { Badge, Button, Card, Input } from "@workspace/ui"

export function Example() {
  return (
    <Card className="p-6">
      <Badge>Draft</Badge>
      <Input aria-label="Course name" placeholder="Course name" />
      <Button>Save</Button>
    </Card>
  )
}
```

Individual imports also work, for example `import { Button } from "@workspace/ui/components/button"`.

## Layouts

Add `"@workspace/layout": "*"` to the app's dependencies and run `npm install` from the root. Import `@workspace/layout/styles.css` after `@workspace/ui/globals.css` in the app's CSS entry file so Tailwind scans the layout components.

The [AppShell](packages/layout/src/app-shell.tsx) provides the [sidebar](packages/layout/src/app-sidebar.tsx), mobile drawer, sticky breadcrumb header and page width. Render it inside a React Router provider. [College OS](apps/college-os/src/App.tsx) passes branding, routes and profile data as props. Use a different `storageKey` for each app.

```tsx
import { AppShell, PageHeader, StatGrid, StatCard } from "@workspace/layout"
```

The [PlaygroundLayout](packages/layout/src/playground-layout.tsx) renders the component index and sections from the `groups` supplied by [UI Playground](apps/ui-playground/src/main.tsx). Each demo needs a unique `id` for its link.

## Shared form controls

Add `"@workspace/forms": "*"` to the consuming app. The [shared controls](packages/forms/src/form-fields.tsx) connect React Hook Form to the UI package. Each control manages its own label, required indicator, optional description, and accessible error message. Keep validation rules in the Zod schema.

```tsx
import { TextField, useCourseForm } from "@workspace/forms"

export function CourseFields() {
  const { control } = useCourseForm()
  return <TextField control={control} name="title" label="Course title" required />
}
```

See the [playground form](apps/ui-playground/src/FormFieldsDemo.tsx) for `TextField`, `NumberField`, `SelectField` and `TextareaField`. Empty numeric fields supply `NaN` to the schema so they can be distinguished from zero.

## CustomButton

`CustomButton` wraps the shared shadcn Button. It defaults to `variant="primary"`, `size="md"` and `type="button"`. It accepts native button props such as `onClick`, `disabled` and `type="submit"`.

```tsx
import { CustomButton } from "@workspace/ui"

export function Actions() {
  return (
    <div className="flex flex-wrap gap-2">
      <CustomButton variant="primary" size="lg">Save</CustomButton>
      <CustomButton variant="secondary">Cancel</CustomButton>
      <CustomButton variant="outline" size="sm">Preview</CustomButton>
      <CustomButton variant="danger" disabled>Delete</CustomButton>
    </div>
  )
}
```

## Maintain the shared UI

Edit components in `packages/ui/src/components/` and theme tokens in `packages/ui/src/styles/globals.css`. To try a shared change, adjust `--primary` while both apps are running. Check the College OS active tab and the playground buttons.

For a new component, add its source to the shared components folder, declare its dependencies in `packages/ui/package.json`, and export it from `packages/ui/src/index.ts`. The apps use the TypeScript source directly. Rebuild each app for production after a shared change.
