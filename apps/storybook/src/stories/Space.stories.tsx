import type { Meta, StoryObj } from '@storybook/react';
import { Space, Button } from '@sunyfg/ui';

const meta = {
  title: 'Components/Space',
  component: Space,
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    wrap: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Space>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: (args) => (
    <Space {...args}>
      <Button variant="primary">Button 1</Button>
      <Button variant="secondary">Button 2</Button>
      <Button variant="outline">Button 3</Button>
    </Space>
  ),
  args: {
    direction: 'horizontal',
    size: 'md',
  },
};

export const Vertical: Story = {
  render: (args) => (
    <Space {...args}>
      <Button variant="primary">Button 1</Button>
      <Button variant="secondary">Button 2</Button>
      <Button variant="outline">Button 3</Button>
    </Space>
  ),
  args: {
    direction: 'vertical',
    size: 'md',
  },
};

export const SmallGap: Story = {
  render: (args) => (
    <Space {...args}>
      <Button variant="primary">A</Button>
      <Button variant="secondary">B</Button>
      <Button variant="outline">C</Button>
    </Space>
  ),
  args: {
    direction: 'horizontal',
    size: 'sm',
  },
};

export const LargeGap: Story = {
  render: (args) => (
    <Space {...args}>
      <Button variant="primary">A</Button>
      <Button variant="secondary">B</Button>
      <Button variant="outline">C</Button>
    </Space>
  ),
  args: {
    direction: 'horizontal',
    size: 'lg',
  },
};

export const Wrapped: Story = {
  render: (args) => (
    <Space {...args}>
      <Button variant="primary">Item 1</Button>
      <Button variant="secondary">Item 2</Button>
      <Button variant="outline">Item 3</Button>
      <Button variant="primary">Item 4</Button>
      <Button variant="secondary">Item 5</Button>
      <Button variant="outline">Item 6</Button>
      <Button variant="primary">Item 7</Button>
      <Button variant="secondary">Item 8</Button>
      <Button variant="outline">Item 9</Button>
      <Button variant="primary">Item 10</Button>
    </Space>
  ),
  args: {
    direction: 'horizontal',
    size: 'md',
    wrap: true,
  },
};

export const NoWrap: Story = {
  render: (args) => (
    <div style={{ maxWidth: 300, border: '1px dashed #ccc', padding: 8 }}>
      <Space {...args}>
        <Button variant="primary">Short</Button>
        <Button variant="secondary">Very Long Button Name</Button>
        <Button variant="outline">Another</Button>
      </Space>
    </div>
  ),
  args: {
    direction: 'horizontal',
    size: 'md',
    wrap: false,
  },
};
