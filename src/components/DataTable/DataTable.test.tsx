import { render, screen, fireEvent } from '@testing-library/react'
import { vi, describe, it, expect } from 'vitest'
import '@testing-library/jest-dom'
import { DataTable, Column } from './DataTable'

interface User {
  id: number
  name: string
  age: number
}

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
]

const data: User[] = [
  { id: 1, name: 'Alice', age: 30 },
  { id: 2, name: 'Bob', age: 25 },
]

describe('DataTable', () => {
  it('renders rows and sorts by Age', () => {
    render(<DataTable<User> data={data} columns={columns} />)

    // initial render sanity
    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()

    // click the Age column header (use role=columnheader for robustness)
    const ageHeader = screen.getByRole('columnheader', { name: /age/i })
    fireEvent.click(ageHeader)

    // All rows (header + data). First data row should now contain Bob.
    const allRows = screen.getAllByRole('row')
    const firstDataRow = allRows[1]
    expect(firstDataRow).toHaveTextContent('Bob')
  })

  it('selects a row', () => {
    const handler = vi.fn()
    render(
      <DataTable<User>
        data={data}
        columns={columns}
        selectable
        onRowSelect={handler}
      />
    )
    const bobCheckbox = screen.getByLabelText('Select row 2')
    fireEvent.click(bobCheckbox)

    expect(handler).toHaveBeenCalledWith([{ id: 2, name: 'Bob', age: 25 }])
  })

  it('selects all rows', () => {
    const handler = vi.fn()
    render(
      <DataTable<User>
        data={data}
        columns={columns}
        selectable
        onRowSelect={handler}
      />
    )
    const selectAll = screen.getByLabelText('Select all rows')
    fireEvent.click(selectAll)

    expect(handler).toHaveBeenCalledWith(data)
  })

  it('renders loading state', () => {
    render(<DataTable<User> data={[]} columns={columns} loading />)
    expect(screen.getByText(/loading/i)).toBeInTheDocument()
  })

  it('renders empty state', () => {
    render(<DataTable<User> data={[]} columns={columns} />)
    expect(screen.getByText(/no data available/i)).toBeInTheDocument()
  })
})
