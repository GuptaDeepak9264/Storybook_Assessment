import type { Meta, StoryObj } from '@storybook/react'
import { InputField } from './InputField'

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  args: { label: 'Label', placeholder: 'Type here…' },
}
export default meta

type Story = StoryObj<typeof InputField>

export const Default: Story = {}
export const Error: Story = { args: { error: 'This field is required' } }
export const Filled: Story = { args: { variant: 'filled' } }
export const Ghost: Story = { args: { variant: 'ghost' } }
export const Password: Story = { args: { type: 'password' } }
export const Loading: Story = { args: { loading: true } }
export const Sizes: Story = {
  render: (args) => (
    <div className="space-y-3">
      <InputField {...args} size="sm" label="Small" />
      <InputField {...args} size="md" label="Medium" />
      <InputField {...args} size="lg" label="Large" />
    </div>
  ),
}