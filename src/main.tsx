import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import HomePage from './pages/HomePage.tsx'
import PastTensePage from './pages/PastTensePage.tsx'
import ThereIsPage from './pages/ThereIsPage.tsx'
import RelativeClausesPage from './pages/RelativeClausesPage.tsx'
import ThereIsQuizPage from './pages/ThereIsQuizPage.tsx'
import RelativeClausesQuizPage from './pages/RelativeClausesQuizPage.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'past-tense', element: <PastTensePage /> },
      { path: 'there-is', element: <ThereIsPage /> },
      { path: 'relative-clauses', element: <RelativeClausesPage /> },
      { path: 'there-is/quiz', element: <ThereIsQuizPage /> },
      { path: 'relative-clauses/quiz', element: <RelativeClausesQuizPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
