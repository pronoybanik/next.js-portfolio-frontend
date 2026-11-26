"use client";

import { useEffect, useState } from "react";
import HomeProject from "./HomeProject";
import { TProject } from "@/app/types/projectType";

type Project = TProject;

let projectsRequest: Promise<Project[]> | null = null;

const Projects = ({ id }: { id: string }) => {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
      setHasError(true);
      return () => {
        active = false;
      };
    }

    projectsRequest ??= fetch(`${apiUrl}/api/project`, { cache: "no-store" })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok || !Array.isArray(payload?.data)) {
          throw new Error("Invalid response format");
        }
        return payload.data as Project[];
      });

    projectsRequest
      .then((data) => {
        if (active) setProjects(data);
      })
      .catch((error) => {
        console.error("Failed to load projects:", error);
        if (active) setHasError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <HomeProject
      projects={projects ?? undefined}
      loadId={id}
      loading={projects === null && !hasError}
      error={hasError}
    />
  );
};

export default Projects;
