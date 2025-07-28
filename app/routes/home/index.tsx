import type { Route } from "./+types";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Study React Router v7 | Welcome" },
    { name: "description", content: "Custom webapp" },
  ];
}

export default function Home() {
  return <section>hello</section>;
}
