"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="text-sm text-info">Hang on! Loading Contributions...</div>
    ),
  }
);

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const calendarTheme = {
  dark: ["#2a2a2a", "#404040", "#737373", "#a3a3a3", "#ffffff"],
  light: ["#f4f4f5", "#d4d4d8", "#a1a1aa", "#52525b", "#18181b"],
};

// GitHub username for live contribution calendar
const GITHUB_USERNAME = "anandrizz";

export default function GitHubActivity() {
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const colorScheme =
    mounted && resolvedTheme === "light" ? "light" : "dark";

  if (!GITHUB_USERNAME) {
    return (
      <div className="overflow-x-auto">
        {/* Add your GitHub username to GITHUB_USERNAME in components/GitHubActivity.tsx */}
        <div className="text-sm text-info">
          {/* Hang on! Loading Contributions... */}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <GitHubCalendar
        username={GITHUB_USERNAME}
        year={2026}
        blockSize={10}
        blockMargin={3}
        fontSize={12}
        colorScheme={colorScheme}
        theme={calendarTheme}
      />
    </div>
  );
}
