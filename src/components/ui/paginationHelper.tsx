import { Button } from "@/components/ui/button";

interface PaginationHelperProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  maxVisiblePages?: number;
  buttonVariant?: {
    active: "outline" | "ghost" | "default";
    inactive: "outline" | "ghost" | "default";
  };
  buttonClassName?: {
    active: string;
    inactive: string;
  };
}

export const renderPaginationButtons = ({
  currentPage,
  totalPages,
  onPageChange,
  maxVisiblePages = 5,
  buttonVariant = { active: "outline", inactive: "ghost" },
  buttonClassName = { active: "bg-primary text-black font-bold border-primary", inactive: "" }
}: PaginationHelperProps) => {
  const renderButton = (pageNumber: number) => {
    const isCurrent = currentPage === pageNumber;
    return (
      <Button
        key={pageNumber}
        variant={isCurrent ? buttonVariant.active : buttonVariant.inactive}
        className={isCurrent ? buttonClassName.active : buttonClassName.inactive}
        size="sm"
        aria-label={`Page ${pageNumber}`}
        aria-current={isCurrent ? "page" : undefined}
        onClick={() => onPageChange(pageNumber)}
      >
        {pageNumber}
      </Button>
    );
  };

  if (totalPages <= maxVisiblePages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1).map(renderButton);
  }
  
  const pages = [];
  
  // Always show first page
  pages.push(renderButton(1));
  
  // Add ellipsis if needed
  if (currentPage > 3) {
    pages.push(
      <span key="ellipsis-start" className="px-2 text-gray-500" aria-hidden="true">
        ...
      </span>
    );
  }
  
  // Show pages around current page
  const startPage = Math.max(2, currentPage - 1);
  const endPage = Math.min(totalPages - 1, currentPage + 1);
  
  for (let i = startPage; i <= endPage; i++) {
    if (i !== 1 && i !== totalPages) {
      pages.push(renderButton(i));
    }
  }
  
  // Add ellipsis if needed
  if (currentPage < totalPages - 2) {
    pages.push(
      <span key="ellipsis-end" className="px-2 text-gray-500" aria-hidden="true">
        ...
      </span>
    );
  }
  
  // Always show last page if more than 1 page
  if (totalPages > 1) {
    pages.push(renderButton(totalPages));
  }
  
  return pages;
};
