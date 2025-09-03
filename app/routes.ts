import { layout, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  layout('routes/layout.tsx', [route('foo', 'routes/foo.tsx')]),
] satisfies RouteConfig;
