import React from 'react'
import { Recipe } from '@/data/recipes'
type Props = { recipe: Recipe | null }

export default function RecipeDetails({ recipe }: Props) {
  if (!recipe) {
    return <div className="container mt-6 p-6 bg-white rounded shadow text-slate-600">No recipe selected</div>
  }

  return (
    <aside className="container mt-6 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-2">{recipe.name}</h2>
      {recipe.description && <p className="text-slate-700 mb-4">{recipe.description}</p>}
      <h3 className="font-semibold">Ingredients</h3>
      <ul className="list-disc pl-5 mb-4">
        {recipe.ingredients.map((ing, index) => <li key={`${ing}-${index}`}>{ing}</li>)}
      </ul>
      <h3 className="font-semibold">Instructions</h3>
      <p className="whitespace-pre-line">{recipe.instructions}</p>
    </aside>
  )
}
