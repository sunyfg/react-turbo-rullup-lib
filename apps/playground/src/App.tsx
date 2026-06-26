import { Button, Card } from '@sunyfg/ui';
import '@sunyfg/ui/styles.css';

function App() {
  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
      <h1>Component Playground</h1>

      <Card title='Buttons'>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Button variant='primary' size='sm'>
            Small
          </Button>
          <Button variant='primary' size='md'>
            Primary
          </Button>
          <Button variant='primary' size='lg'>
            Large
          </Button>
          <Button variant='secondary'>Secondary</Button>
          <Button variant='outline'>Outline</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Card>
    </div>
  );
}

export default App;
