import { Recipe } from "@/data/recipes";
import { Heart, Eye } from "lucide-react";

type Props = {
  recipe: Recipe;
  onSelect: (id: number) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
};

export default function RecipeCard({ recipe, onSelect, isFavorite, onToggleFavorite }: Props) {
  return (
    <li className="bg-gray-100 rounded-xl shadow-lg overflow-hidden flex flex-col pl-4">

      <div className="p-3 flex-1">
        <h2 className="text-lg font-bold text-gray-800">{recipe.name}</h2>
        {recipe.description && <p className="text-sm text-gray-600 mt-1">{recipe.description}</p>}
      </div>

      <div className="p-4 flex justify-end items-center gap-2 bg-gray-50 border-t">
        <button
          type="button"
          aria-label="View Details"
          onClick={() => onSelect(recipe.id)}
          className="flex items-center gap-2 px-3 py-1 rounded text-sm text-slate-600 hover:bg-slate-200 transition"
        >
          <Eye size={16} />
          View
        </button>
        <button
          type="button"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(recipe.id);
          }}
          className={`flex items-center gap-2 px-3 py-1 rounded text-sm font-semibold transition ${
            isFavorite ? "bg-rose-500 text-white hover:bg-rose-600" : "bg-slate-200 text-slate-700 hover:bg-slate-300"
          }`}
        >
          <Heart className={isFavorite ? "fill-current" : ""} size={16} />
          {isFavorite ? "Unfavorite" : "Favorite"}
        </button>


      </div>
    </li>
  );
}
