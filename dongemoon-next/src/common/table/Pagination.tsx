import clsx from 'clsx'
import React from 'react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const startPage = Math.max(currentPage - 2, 1)
  const endPage = Math.min(currentPage + 2, totalPages)

  const pages = []
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i)
  }

  return (
    <div className='flex items-center justify-center gap-2 mt-4'>
      <button
        className='px-3 py-1 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed'
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ❮
      </button>

      {pages.map((page) => (
        <button
          key={page}
          className={clsx('px-3 py-1 border rounded-md', {
            'bg-primary-50 text-neutral-100': currentPage === page,
            'bg-neutral-100': currentPage !== page,
          })}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      <button
        className='px-3 py-1 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed'
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        ❯
      </button>
    </div>
  )
}

export default Pagination
