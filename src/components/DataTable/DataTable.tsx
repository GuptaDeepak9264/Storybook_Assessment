import React, { useMemo, useState } from 'react'

export interface Column<T> {
  key: string
  title: string
  dataIndex: keyof T
  sortable?: boolean
}

export interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
  selectable?: boolean
  onRowSelect?: (selectedRows: T[]) => void
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null)
  const [sortAsc, setSortAsc] = useState(true)
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set())

  const handleSort = (col: Column<T>) => {
    if (!col.sortable) return
    if (sortKey === col.dataIndex) {
      setSortAsc((s) => !s)
    } else {
      setSortKey(col.dataIndex)
      setSortAsc(true)
    }
  }

  const sorted = useMemo(() => {
    const arr = [...data]
    if (!sortKey) return arr
    return arr.sort((a, b) => {
      const va = a[sortKey] as unknown
      const vb = b[sortKey] as unknown
      if (typeof va === 'number' && typeof vb === 'number') {
        return sortAsc ? va - vb : vb - va
      }
      return sortAsc
        ? String(va).localeCompare(String(vb))
        : String(vb).localeCompare(String(va))
    })
  }, [data, sortKey, sortAsc])

  const toggleRow = (id: string | number) => {
    const s = new Set(selectedIds)
    if (s.has(id)) s.delete(id)
    else s.add(id)
    setSelectedIds(s)
    onRowSelect?.(data.filter((d) => s.has(d.id)))
  }

  const toggleAll = () => {
    if (selectedIds.size === data.length) {
      setSelectedIds(new Set())
      onRowSelect?.([])
    } else {
      const s = new Set<string | number>(data.map((d) => d.id))
      setSelectedIds(s)
      onRowSelect?.(data)
    }
  }

  if (loading) return <div className="p-4 text-center">Loading…</div>
  if (!data.length) return <div className="p-4 text-center text-gray-500">No data available</div>

  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-200 text-sm">
        <thead className="bg-gray-100">
          <tr>
            {selectable && (
              <th className="p-2 border-r">
                <input
                  aria-label="Select all rows"
                  type="checkbox"
                  checked={selectedIds.size === data.length}
                  onChange={toggleAll}
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => handleSort(col)}
                className={`p-2 text-left ${col.sortable ? 'cursor-pointer hover:bg-gray-200' : ''}`}
                aria-sort={sortKey === col.dataIndex ? (sortAsc ? 'ascending' : 'descending') : 'none'}
              >
                {col.title}
                {col.sortable && sortKey === col.dataIndex && (sortAsc ? ' 🔼' : ' 🔽')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={row.id} className="border-t hover:bg-gray-50">
              {selectable && (
                <td className="p-2 border-r">
                  <input
                    aria-label={`Select row ${row.id}`}
                    type="checkbox"
                    checked={selectedIds.has(row.id)}
                    onChange={() => toggleRow(row.id)}
                  />
                </td>
              )}
              {columns.map((col) => (
                <td key={col.key} className="p-2">
                  {String(row[col.dataIndex])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
