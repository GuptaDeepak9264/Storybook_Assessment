import type { Meta, StoryObj } from '@storybook/react'
import { DataTable } from './DataTable'

interface User {
  id: number
  name: string
  email: string
  age: number
}

const rows: User[] = [
  { id: 1, name: 'Alice', email: 'alice@mail.com', age: 30 },
  { id: 2, name: 'Bob', email: 'bob@mail.com', age: 25 },
  { id: 3, name: 'Charlie', email: 'charlie@mail.com', age: 27 },
]

const meta: Meta<typeof DataTable<User>> = {
  title: 'Components/DataTable',
  component: DataTable<User>,
}
export default meta

type Story = StoryObj<typeof DataTable<User>>

export const Default: Story = {
  args: {
    data: rows,
    columns: [
      { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
      { key: 'email', title: 'Email', dataIndex: 'email' },
      { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
    ],
    selectable: true,
  },
}