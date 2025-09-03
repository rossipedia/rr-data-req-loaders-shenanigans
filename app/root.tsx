import type { unstable_MiddlewareFunction } from 'react-router';

export const unstable_middleware: unstable_MiddlewareFunction[] = [
  async (_, next) => {
    const response = await next();
    console.log('');
    return response;
  },
];

export function loader() {
  console.log('root loader');
  return null;
}

export default function App() {
  return null;
}
