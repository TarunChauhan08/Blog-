
interface Props {
  search: string;
  setSearch: (s: string) => void;
  onOpenPost: () => void;
}

export default function Header({ search, setSearch, onOpenPost }: Props){
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="w-1/3">
        <input
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          placeholder="Search by title or author..."
          className="w-full border rounded-md px-3 py-2 focus:outline-none bg-white"
        />
      </div>
      <div>
        <button onClick={onOpenPost} className="px-4 py-2 bg-blue-600 text-white rounded-md shadow">
          Post Blog
        </button>
      </div>
    </div>
  );
}
