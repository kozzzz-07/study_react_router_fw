import type { Route } from "./+types";

export async function loader({ request }: Route.LoaderArgs): Promise<any> {
  // ssrがfalseの時はクライアントサイドで実行される。 その場合は「hydrate fallback」を使ってローディング中の表示を用意する必要がある
  const res = await fetch("http://localhost:8000/projects");
  const data = await res.json();
  return { projects: data };
}

export default function ProjectPage({ loaderData }: Route.ComponentProps) {
  const { projects } = loaderData;
  console.log(projects);

  return (
    <>
      <h2 className="text-3xl font-bold text-white mb-8">🚀 Projects</h2>
    </>
  );
}
