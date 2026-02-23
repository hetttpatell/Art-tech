import type { Route } from "./+types/home";
import Navbar from "../../Components/Navbar";
import { ArrowRight, Layers } from "lucide-react";
import Button from "../../Components/UI/Button";
import Hero from "../../Components/Hero"
import Projects from "../../Components/Projects"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="home">
      <Navbar />
      <Hero />
      <Projects />
    </div>
  );
}
