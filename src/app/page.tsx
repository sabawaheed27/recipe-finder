"use client";
import React, { useMemo, useRef, useState } from 'react'
import Header from './Components/Header';
import { SearchBar } from './Components/SearchBar'
import RecipeList from './Components/RecipeList'
import RecipeDetails from './Components/RecipeDetails'
import { recipes as allRecipes } from '../data/recipes'

export default function Home() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [favorites, setFavorites] = useState<number[]>([])
  const searchInputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return allRecipes
    return allRecipes.filter(r => r.name.toLowerCase().includes(query.toLowerCase()))
  }, [query])

  const selected = useMemo(
    () => allRecipes.find(r => r.id === selectedId) ?? null,
    [selectedId]
  );

  function handleSearch(q: string) {
    setQuery(q)
  }

  function handleSelect(id: number) {
    setSelectedId(id)
  }

  function handleToggleFavorite(id: number) {
    setFavorites(prev => {
      if (prev.includes(id)) {
        return prev.filter(favId => favId !== id)
      }
      return [...prev, id]
    })
  }

  function focusSearchInput() {
    searchInputRef.current?.focus();
  }

  return (
    <div>
      <Header subtitle="Find tasty meals quickly" onFocusSearch={focusSearchInput} favoritesCount={favorites.length} />
      <SearchBar ref={searchInputRef} value={query} onChange={setQuery} onSearch={handleSearch} />
      <main className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecipeList recipes={results} onSelect={handleSelect} favorites={favorites} onToggleFavorite={handleToggleFavorite} />
          </div>
          <div className="lg:col-span-1">
            <RecipeDetails recipe={selected} />
          </div>
        </div>
      </main>
    </div>
  )
}
