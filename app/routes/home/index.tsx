import type { Route } from "./+types";
import { FeaturedProjects } from "~/components/FeaturedProjects";
import type { PostMeta, Project } from "~/types";
import { AboutPreview } from "~/components/AboutPreview";
import { LatestPosts } from "~/components/LatestPosts";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Study React Router v7 | Welcome" },
    { name: "description", content: "Custom webapp" },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[]; posts: PostMeta[] }> {
  const url = new URL(request.url);
  const [projectRes, postRes] = await Promise.all([
    fetch(`${import.meta.env.VITE_API_URL}/projects`),
    fetch(new URL("/posts-meta.json", url)),
  ]);

  if (!projectRes.ok || !postRes.ok) {
    throw Error("Failed to fetch projects or posts");
  }

  const [projects, posts] = await Promise.all([
    projectRes.json(),
    postRes.json(),
  ]);

  return { projects, posts };
}

export default function HomePage({ loaderData }: Route.ComponentProps) {
  const { projects, posts } = loaderData;

  return (
    <>
      <FeaturedProjects projects={projects} count={2} />
      <AboutPreview />
      <LatestPosts posts={posts} />
    </>
  );
}
