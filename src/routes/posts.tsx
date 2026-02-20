import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'

export const Route = createFileRoute('/posts')({
  component: RouteComponent,
})

async function fetchPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  if (!res.ok) throw new Error('Failed to fetch posts')
  return res.json()
}

function RouteComponent() {
  const { data, isPending, isFetching, isError, refetch } = useQuery({ 
    queryKey: ['posts'], 
    queryFn: fetchPosts 
  });

  if (isPending) return <div className="p-6">Loading posts…</div>
  if (isError) return <div className="p-6 text-red-600">Error loading posts</div>

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Posts (JSONPlaceholder)</h2>
          {
          isFetching  && 
          <Loader2 className="w-4 h-4 animate-spin" />
          }
          <Button onClick={() => refetch()} disabled={isFetching}>Refetch</Button>
        </div>

        <ul className="space-y-3">
          {data.map((post: any) => (
            <li key={post.id} className="p-3 bg-white rounded shadow-sm">
              <div className="font-medium">{post.title}</div>
              <div className="text-sm text-slate-500">{post.body}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

