
type Props = 
{ title?: string; 
  subtitle?: string;
  onFocusSearch?: () => void; 
  favoritesCount?: number }

export default function Header({ title = 'Recipe Finder', subtitle, onFocusSearch, favoritesCount = 0 }: Props) {
  return (
    <header className="bg-gradient-to-r from-rose-400 via-orange-300 to-yellow-300 p-6 py-6 mb-6">
      <div className="container flex items-center justify-between">
        <div>
          <h1 className=" text-3xl font-extrabold text-white" role="heading">{title}</h1>
          {subtitle && <p className="text-white/90 mt-1">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white px-3 py-1 rounded bg-white/20">Favorites: <strong>{favoritesCount}</strong></span>
          <button
            onClick={onFocusSearch}
            aria-label="focus-search"
            className="px-3 py-2 bg-white text-slate-800 rounded shadow hover:bg-white/90"
          >
            Focus search
          </button>
        </div>
      </div>
    </header>
  )
}
