import type { Route } from "./+types/home";
import { DemoCard } from "../components/demo-card";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "React Router CSR Template" },
    { name: "description", content: "A modern foundation for your next SPA project." },
  ];
}

export default function Home() {
  return <DemoCard />;
}
