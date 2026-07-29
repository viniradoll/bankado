import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/charts/styles.css';
import {
  Input,
  MantineProvider
} from '@mantine/core';

export default function App() {

  return (
    <>
    <MantineProvider defaultColorScheme='dark'>
      <Input placeholder="Type something" />
    </MantineProvider>
    </>
  )
}
