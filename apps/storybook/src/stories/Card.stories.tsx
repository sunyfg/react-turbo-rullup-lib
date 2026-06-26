import type { Meta, StoryObj } from '@storybook/react';
import { Card, Button } from '@sunyfg/ui';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
    },
    children: {
      control: 'text',
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Card Title',
    children: 'This is the card body content.',
  },
};

export const WithButtons: Story = {
  render: (args) => (
    <Card {...args}>
      <div style={{ display: 'flex', gap: 12 }}>
        <Button variant="primary">Save</Button>
        <Button variant="outline">Cancel</Button>
      </div>
    </Card>
  ),
  args: {
    title: 'Actions',
  },
};

export const NoTitle: Story = {
  args: {
    children: 'A card without a title.',
  },
};
