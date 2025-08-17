import React from 'react'
import { Recipe } from '@/data/recipes'
import RecipeCard from '../RecipeCard'

type Props = {
  recipes: Recipe[];
  onSelect: (id: number) => void;
  favorites: number[];
  onToggleFavorite: (id: number) => void;
}

export default function RecipeList({ recipes, onSelect, favorites, onToggleFavorite }: Props) {
  if (!recipes || recipes.length === 0) {
    return <p className="container text-center text-slate-600">No recipes found</p>
  }

  return (
    <ul role="list" className="container grid grid-cols-1 md:grid-cols-2 gap-4">
      {recipes.map(r => {
        const isFavorite = favorites.includes(r.id)
        return (
          <RecipeCard key={r.id} recipe={r} onSelect={onSelect} isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />
        )
      })}
    </ul>
  )
}
