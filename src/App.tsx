import './App.css'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import AppTheme from './providers/ThemeProvider'
import InternalLayout from './layout/InternalLayout'
import { TodoProvider } from './providers/TodoProvider'

function App() {
    const HomePage = lazy(() => import('./pages/Home'))

    const router = createBrowserRouter(
        [
            {
                path: '/home',
                element: (
                    <Suspense fallback={<div>Loading...</div>}>
                        <InternalLayout>
                            <HomePage />
                        </InternalLayout>
                    </Suspense>
                ),
            },
            {
                path: '*',
                element: (
                    <Suspense fallback={<div>Loading...</div>}>
                        <Navigate to="/home" />
                    </Suspense>
                ),
            },
        ],
        {
            basename: '/app',
        }
    )

    return (
        <AppTheme>
            <TodoProvider>
                <RouterProvider router={router} />
            </TodoProvider>
        </AppTheme>
    )
}

export default App
