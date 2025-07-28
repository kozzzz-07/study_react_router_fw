import { useEffect } from "react";
import type { Route } from "./+types";
import { Hero } from "~/components/Hero";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Study React Router v7 | Welcome" },
    { name: "description", content: "Custom webapp" },
  ];
}

export default function Home() {
  // NOTE: クライアントのハイドレーション時に実行されるため、hookが利用できる。
  useEffect(() => {
    console.log(window.scrollX);
  }, []);

  const now = new Date().toISOString();

  if (typeof window === "undefined") {
    console.log("Server Render At: ", now);
  } else {
    console.log("Client Hydration At: ", now);
  }

  return (
    <section>
      <Hero name="Hoge" />
    </section>
  );
}
