// Server component — wraps the client-side projects content
import { LanguageProvider } from "@/context/LanguageContext";
import prisma from "@/lib/prisma";
import { getSiteContent } from "@/lib/siteContent";
import ProjectsContent from "./ProjectsContent";

import { translateDeep } from "@/lib/translationService";

export const revalidate = 3600; // ISR; refreshed instantly by /api/revalidate when the dashboard saves

const KEYS = ["projects.title", "projects.subtitle"];

export default async function Projects() {
  const [projects, sc] = await Promise.all([
    prisma.energeticaProject.findMany({ orderBy: { order: "asc" } }),
    getSiteContent(KEYS),
  ]);

  const [projectsAr, scAr] = await Promise.all([
    translateDeep(projects),
    translateDeep(sc),
  ]);

  return (
    <LanguageProvider dbContent={sc} dbContentAr={scAr}>
      <ProjectsContent projects={projects} projectsAr={projectsAr} sc={sc} scAr={scAr} />
    </LanguageProvider>
  );
}
