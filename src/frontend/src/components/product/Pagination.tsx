import { useDispatch } from "react-redux";
import { setCurrentPage } from "../../redux/slices/productSlice";
import type { AppDispatch } from "../../redux/store";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  const dispatch = useDispatch<AppDispatch>();

  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const visiblePages = pages.filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1,
  );

  const withEllipsis: (number | "...")[] = [];
  visiblePages.forEach((p, i) => {
    if (i > 0 && (p as number) - (visiblePages[i - 1] as number) > 1) {
      withEllipsis.push("...");
    }
    withEllipsis.push(p);
  });

  return (
    <div
      className="flex items-center justify-center gap-1 mt-8"
      data-ocid="pagination"
    >
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => dispatch(setCurrentPage(currentPage - 1))}
        className="px-3 py-2 rounded-md text-sm font-medium border border-border text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-smooth"
        data-ocid="pagination_prev"
      >
        ← Prev
      </button>

      {withEllipsis.map((p, _i) =>
        p === "..." ? (
          <span
            key={`ellipsis-before-${typeof withEllipsis[_i + 1] === "number" ? withEllipsis[_i + 1] : "end"}`}
            className="px-2 py-2 text-muted-foreground text-sm"
          >
            …
          </span>
        ) : (
          <button
            type="button"
            key={p}
            onClick={() => dispatch(setCurrentPage(p as number))}
            className={`px-3 py-2 rounded-md text-sm font-medium border transition-smooth ${
              currentPage === p
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-foreground hover:bg-muted"
            }`}
            data-ocid={`pagination.page.${p}`}
          >
            {p}
          </button>
        ),
      )}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => dispatch(setCurrentPage(currentPage + 1))}
        className="px-3 py-2 rounded-md text-sm font-medium border border-border text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-smooth"
        data-ocid="pagination_next"
      >
        Next →
      </button>
    </div>
  );
}
