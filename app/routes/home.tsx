import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Study React Router v7" },
    { name: "description", content: "Custom webapp" },
  ];
}

export default function Home() {
  return <>hello</>;
}
