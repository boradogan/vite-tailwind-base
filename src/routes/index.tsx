import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="text-center space-y-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Tracer Sandbox (TanStack Edition)
        </h1>
        <p className="text-slate-500">
          Vite + React + Tailwind CSS + shadcn/ui +
          <div>
          </div>
          <span className="text-slate-800 font-bold">
          Tanstack Router + Tanstack Query

          </span>
        </p>
        
        {/* A simple button to prove shadcn and Tailwind are working */}
        <div className="flex items-center justify-center gap-3">
          <Link to={"/posts"}>
            <Button>
              Posts demo
            </Button>
          </Link>
        </div>
      </div>
    </div>
  </>
}
