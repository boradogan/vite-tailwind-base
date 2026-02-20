import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

export const queryClient = new QueryClient();

type TanstackQueryProviderProps = {
    children: React.ReactNode
}

export default function TanstackQueryProvider({children}: TanstackQueryProviderProps) {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
            {
                import.meta.env.DEV && 
                <ReactQueryDevtools/>
            }
        </QueryClientProvider>
    )
}