import ProjectSection from "@/components/ProjectSection";
import { getAllProject } from "@/services/project";
import { TProject } from "@/app/types/projectType";

const ProjectPage = async () => {
  try {
    const response = await getAllProject();
    if (response instanceof Error) throw response;

    if (!Array.isArray(response?.data)) {
      throw new Error(response?.message || "Unexpected project response.");
    }

    const projects = (response.data as TProject[]).slice().sort((first, second) => {
      const firstOrder = Number.isFinite(first.displayOrder)
        ? Number(first.displayOrder)
        : Number.MAX_SAFE_INTEGER;
      const secondOrder = Number.isFinite(second.displayOrder)
        ? Number(second.displayOrder)
        : Number.MAX_SAFE_INTEGER;

      if (firstOrder === Number.MAX_SAFE_INTEGER &&
        secondOrder === Number.MAX_SAFE_INTEGER) return 0;
      if (firstOrder === Number.MAX_SAFE_INTEGER) return 1;
      if (secondOrder === Number.MAX_SAFE_INTEGER) return -1;
      return secondOrder - firstOrder;
    });

    return <ProjectSection project={projects} />;
  } catch (error) {
    console.error("Failed to load projects:", error);

    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-[#0d0e11] px-5 pt-20 text-[#e3e2e6]">
        <div
          role="alert"
          className="w-full max-w-xl rounded-2xl border border-[#343538]/60 bg-[#1b1b1f] p-8 text-center"
        >
          <h1 className="text-2xl font-semibold text-[#ffb4ab]">
            Failed to load projects
          </h1>
          <p className="mt-3 text-sm text-[#c5c9b0]">
            Please try again later.
          </p>
        </div>
      </main>
    );
  }
};

export default ProjectPage;
