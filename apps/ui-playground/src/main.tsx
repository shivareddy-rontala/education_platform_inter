import { PlaygroundLayout } from "@workspace/layout"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Card, CardTitle } from "@workspace/ui/components/card"
import { Input } from "@workspace/ui/components/input"
import { RotateCcw } from "lucide-react"
import { StrictMode, useState } from "react"
import { createRoot } from "react-dom/client"
import { CustomButtonDemo } from "./CustomButtonDemo"
import { FormFieldsDemo } from "./FormFieldsDemo"
import "./index.css"

function Playground() {
  const [count, setCount] = useState(0)
  const [title, setTitle] = useState("Linear Algebra")
  const [saved, setSaved] = useState(false)

  const groups = [
    {
      title: "Application components",
      items: [
        { id: "custom-button", name: "CustomButton", path: "@workspace/ui/components/custom-button", demo: <CustomButtonDemo /> },
        { id: "form-fields", name: "Form controls", path: "@workspace/forms", demo: <FormFieldsDemo /> },
      ],
    },
    {
      title: "UI components",
      items: [
        {
          id: "button", name: "Button", path: "@workspace/ui/components/button",
          demo: (
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setCount(count + 1)}>Clicks · {count}</Button>
              <Button variant="outline" disabled={!count} onClick={() => setCount(0)}><RotateCcw /> Reset</Button>
            </div>
          ),
        },
        {
          id: "input", name: "Input", path: "@workspace/ui/components/input",
          demo: (
            <label className="grid max-w-sm gap-2 font-medium">
              Course title
              <Input placeholder="Enter a title" maxLength={48} value={title} onChange={event => setTitle(event.target.value)} />
            </label>
          ),
        },
        {
          id: "badge", name: "Badge", path: "@workspace/ui/components/badge",
          demo: (
            <div className="flex flex-wrap gap-3">
              <Badge variant={saved ? "default" : "outline"}>{saved ? "Saved" : "Unsaved"}</Badge>
              <Badge variant="secondary">4 credits</Badge>
              <Badge variant="destructive">Full</Badge>
            </div>
          ),
        },
        {
          id: "card", name: "Card", path: "@workspace/ui/components/card",
          demo: (
            <Card className="max-w-sm flex-row items-center justify-between gap-3 p-4">
              <CardTitle className="min-w-0 leading-snug wrap-anywhere">{title.trim() || "Untitled course"}</CardTitle>
              <Button size="sm" variant={saved ? "outline" : "default"}
                onClick={() => setSaved(!saved)}>{saved ? "Remove" : "Save"}</Button>
            </Card>
          ),
        },
      ],
    },
  ]

  return (
    <PlaygroundLayout
      title="UI Playground"
      description="Explore the shared components and try form validation."
      groups={groups}
    />
  )
}

createRoot(document.getElementById("root")!).render(<StrictMode><Playground /></StrictMode>)
