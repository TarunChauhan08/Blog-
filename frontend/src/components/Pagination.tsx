
interface Props {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function Pagination({ page, totalPages, onPrev, onNext }: Props){
  return (
    <div className="flex items-center justify-between mt-6 ">
      <button
        onClick={onPrev}
        disabled={page <= 0}
        className={`px-4 py-2 rounded-md border ${page <= 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
      >
        Previous
      </button>

      <div className="text-sm text-gray-600">Page {page + 1} of {Math.max(1, totalPages)}</div>

      <button
        onClick={onNext}
        disabled={page + 1 >= totalPages}
        className={`px-4 py-2 rounded-md border ${page + 1 >= totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
      >
        Next
      </button>
    </div>
  );
}
