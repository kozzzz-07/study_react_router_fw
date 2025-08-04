import type { Project } from "~/types";
import type { Route } from "./+types";
import { ProjectCard } from "~/components/ProjectCard";
import { useState } from "react";
import { Pagination } from "~/components/Pagination";
import { AnimatePresence, motion } from "framer-motion";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Study React Router v7 | Projects" },
    { name: "description", content: "My website project portfolio" },
  ];
}

// サーバーローダーの例
// https://reactrouter.com/start/framework/route-module#loader
export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[] }> {
  // ssrがfalseの時はクライアントサイドで実行される。 その場合は「hydrate fallback」を使ってローディング中の表示を用意する必要がある
  const res = await fetch(`${import.meta.env.VITE_API_URL}/projects`);
  const data = await res.json();
  return { projects: data };
}

export default function ProjectPage({ loaderData }: Route.ComponentProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { projects } = loaderData;

  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];
  const filletedProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  // ページネーション初期値
  const [currentPage, setCurrentPage] = useState(1);
  const ProjectPerPage = 10;

  // トータルページ数の計算
  const totalPages = Math.ceil(filletedProjects.length / ProjectPerPage);
  // projects配列から現在のページに表示すべき部分だけを切り出すための「開始インデックス」と「終了インデックス」を計算
  const indexOfLast = currentPage * ProjectPerPage;
  const indexOfFirst = indexOfLast - ProjectPerPage;
  // 現在のページに表示するプロジェクト
  const currentProjects = filletedProjects.slice(indexOfFirst, indexOfLast);

  return (
    <>
      <h2 className="text-3xl font-bold text-white mb-8">🚀 Projects</h2>
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              setCurrentPage(1);
            }}
            className={`px-3 py-1 rounded text-sm cursor-pointer ${selectedCategory === category ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-200"}`}
          >
            {category}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div layout className="grid gap-6 sm:grid-cols-2">
          {currentProjects.map((project) => (
            <motion.div key={project.id} layout>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </>
  );
}
