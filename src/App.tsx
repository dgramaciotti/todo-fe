import './App.css'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import AppTheme from './providers/ThemeProvider'

function App() {
    const HomePage = lazy(() => import('./pages/Home'))

    const router = createBrowserRouter(
        [
            {
                path: '/home',
                element: (
                    <Suspense fallback={<div>Loading...</div>}>
                        <HomePage />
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
            <RouterProvider router={router} />
        </AppTheme>
    )
}

export default App
