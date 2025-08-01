import type { Project } from "~/types";
import type { Route } from "./+types";

// クライアントローダーの例
// https://reactrouter.com/start/framework/route-module#hydratefallback
export async function clientLoader({
  request,
  params,
}: Route.ClientLoaderArgs): Promise<Project> {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const res = await fetch(`http://localhost:8000/projects/${params.id}`);
  if (!res.ok) {
    throw new Response("Project not found", { status: 404 });
  }
  const project: Project = await res.json();
  return project;
}

export function HydrateFallback() {
  return <p>Loading...</p>;
}

export default function ProjectDetailsPage({
  loaderData,
}: Route.ComponentProps) {
  const project = loaderData;
  console.log(project);
  return <>Project Details</>;
}
