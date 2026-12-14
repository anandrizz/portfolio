"use client";

import { useEffect } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const SHORTCUTS: Record<string, string> = {
  t: "tldr",
  p: "projects",
  s: "skills",
  c: "connect",
};

export default function Navbar() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        !target ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const sectionId = SHORTCUTS[e.key.toLowerCase()];
      if (sectionId) {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <nav className="sticky top-0 w-full z-50 py-5 backdrop-blur-sm">
      <div className="px-4 md:px-8 mx-auto h-9">
        <div className="flex text-body items-center justify-between h-full">
          <div className="h-full flex gap-3 md:gap-5 items-center text-xs md:text-sm">
            <a className="text-shadow-2xs" href="#tldr">
              <span className="hidden sm:inline">[ t ] </span>tldr.
            </a>
            <a className="text-shadow-2xs" href="#projects">
              <span className="hidden sm:inline">[ p ] </span>Projects
            </a>
            <a className="text-shadow-2xs" href="#skills">
              <span className="hidden sm:inline">[ s ] </span>Skills
            </a>
            <a className="text-shadow-2xs" href="#connect">
              <span className="hidden sm:inline">[ c ] </span>Connect
            </a>
          </div>
          <div className="h-full flex gap-5 items-center cursor-pointer">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
