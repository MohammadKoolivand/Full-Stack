import { clsxMerge } from '../utils'
import React from 'react'

export const TableRoot = ({ className, ...props }: React.ComponentProps<'table'>) => (
  <table className={clsxMerge('min-w-full border-collapse', className)} {...props} />
)

export const TableHead = ({ className, ...props }: React.ComponentProps<'thead'>) => (
  <thead className={clsxMerge('', className)} {...props} />
)

export const TableRow = ({ className, ...props }: React.ComponentProps<'tr'>) => (
  <tr className={clsxMerge('', className)} {...props} />
)

export const TableHeaderCell = ({ className, ...props }: React.ComponentProps<'th'>) => (
  <th
    className={clsxMerge('font-poppins border p-2 text-body border-none', className)}
    {...props}
  />
)

export const TableBody = ({ className, ...props }: React.ComponentProps<'tbody'>) => (
  <tbody className={clsxMerge('', className)} {...props} />
)

export const TableCell = ({ className, ...props }: React.ComponentProps<'td'>) => (
  <td
    className={clsxMerge('font-poppins border p-2 text-body border-none', className)}
    {...props}
  />
)
