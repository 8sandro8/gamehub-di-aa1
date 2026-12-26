import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import GameDetailPage from './pages/GameDetailPage'
import NotFoundPage from './pages/NotFoundPage'
import type { Game, Genre, Platform } from './types/rawg'
import type { SortOrder } from './types/filters'
import { getGames, getGenres, getPlatforms } from './utils/api'
import './App.css'

function App() {
  const [games, setGames] = useState<Game[]>([])
  const [genres, setGenres] = useState<Genre[]>([])
  const [platforms, setPlatforms] = useState<Platform[]>([])

  const [loadingGames, setLoadingGames] = useState(true)
  const [loadingGenres, setLoadingGenres] = useState(true)
  const [loadingPlatforms, setLoadingPlatforms] = useState(true)

  const [errorGames, setErrorGames] = useState<string | null>(null)
  const [errorGenres, setErrorGenres] = useState<string | null>(null)
  const [errorPlatforms, setErrorPlatforms] = useState<string | null>(null)

  const [query, setQuery] = useState('')
  const [genreFilter, setGenreFilter] = useState('all')
  const [platformFilter, setPlatformFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState<SortOrder>('name-asc')

  useEffect(() => {
    getGames()
      .then((data) => {
        setGames(data.results)
        setLoadingGames(false)
      })
      .catch((error: Error) => {
        setErrorGames(error.message)
        setLoadingGames(false)
      })

    getGenres()
      .then((data) => {
        setGenres(data.results)
        setLoadingGenres(false)
      })
      .catch((error: Error) => {
        setErrorGenres(error.message)
        setLoadingGenres(false)
      })

    getPlatforms()
      .then((data) => {
        setPlatforms(data.results)
        setLoadingPlatforms(false)
      })
      .catch((error: Error) => {
        setErrorPlatforms(error.message)
        setLoadingPlatforms(false)
      })
  }, [])

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                games={games}
                genres={genres}
                platforms={platforms}
                loadingGames={loadingGames}
                loadingGenres={loadingGenres}
                loadingPlatforms={loadingPlatforms}
                errorGames={errorGames}
                errorGenres={errorGenres}
                errorPlatforms={errorPlatforms}
                query={query}
                genreFilter={genreFilter}
                platformFilter={platformFilter}
                sortOrder={sortOrder}
                onQueryChange={setQuery}
                onGenreChange={setGenreFilter}
                onPlatformChange={setPlatformFilter}
                onSortChange={setSortOrder}
              />
            }
          />
          <Route path="/games/:id" element={<GameDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
