import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="text-center space-y-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Tracer Sandbox
        </h1>
        <p className="text-slate-500">
          Vite + React + Tailwind CSS + shadcn/ui
        </p>
        
        {/* A simple button to prove shadcn and Tailwind are working */}
        <Button onClick={() => alert("Ready to build!")}>
          System Check
        </Button>
      </div>
    </div>
  </>
}
