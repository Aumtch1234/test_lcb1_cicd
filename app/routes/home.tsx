import type { Route } from "./+types/home";
import Login from "../components/login";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Login | React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <Login />;
}
