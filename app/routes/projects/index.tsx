import type { Project } from "~/types";
import type { Route } from "./+types";
import { ProjectCard } from "~/components/ProjectCard";
import { useState } from "react";

// サーバーローダーの例
// https://reactrouter.com/start/framework/route-module#loader
export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[] }> {
  // ssrがfalseの時はクライアントサイドで実行される。 その場合は「hydrate fallback」を使ってローディング中の表示を用意する必要がある
  const res = await fetch("http://localhost:8000/projects");
  const data = await res.json();
  return { projects: data };
}

export default function ProjectPage({ loaderData }: Route.ComponentProps) {
  const { projects } = loaderData;

  // 初期値
  const [currentPage, setCurrentPage] = useState(1);
  const ProjectPerPage = 10;

  // トータルページ数の計算
  const totalPages = Math.ceil(projects.length / ProjectPerPage);
  // projects配列から現在のページに表示すべき部分だけを切り出すための「開始インデックス」と「終了インデックス」を計算
  const indexOfLast = currentPage * ProjectPerPage;
  const indexOfFirst = indexOfLast - ProjectPerPage;
  // 現在のページに表示するプロジェクト
  const currentProjects = projects.slice(indexOfFirst, indexOfLast);

  // ページネーションボタン
  const renderPagination = () => (
    <div className="flex justify-center gap-2 mt-8">
      {Array.from({ length: totalPages }, (_, idx) => (
        <button
          key={idx + 1}
          className={`px-3 py-1 cursor-pointer rounded ${currentPage === idx + 1 ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-200"}`}
          onClick={() => setCurrentPage(idx + 1)}
        >
          {idx + 1}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <h2 className="text-3xl font-bold text-white mb-8">🚀 Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {currentProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      {totalPages > 1 && renderPagination()}
    </>
  );
}
