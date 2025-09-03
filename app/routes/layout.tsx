import { Outlet } from "react-router";

export function loader() {
  console.log('layout loader');
  return null;
}

export default function Layout() {
  return <Outlet />
}