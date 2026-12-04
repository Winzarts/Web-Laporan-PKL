
import Image from "next/image";
import { MenuBar } from "@/components/ui/MenuBar";
import { Footer } from "@/components/ui/Footer";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { getLocale } from "next-intl/server";
import { getMessages } from "@/il8n/getMessages";

const skillImages = [
  "/competence/remote-desktop.jpg",
  "/competence/ticketing-system.png",
  "/competence/operating-system.png",
  "/competence/hardware-software.jpg",
  "/competence/reverse-engineering.png",
  "/competence/malware-analysis.png",
];

export default async function Competence() {
  const currentLocale = await getLocale();
  const locale = currentLocale === "en" ? "en" : "id";
  const messages = await getMessages("competence", locale);

  const competence = messages.Competence;

  const labels = {
    id: {
      introduction: "Kompetensi Saya",
      skills: "Keahlian dan Kompetensi",
      projects: "Proyek dan Pengalaman",
      procedures: "Tahapan Pelaksanaan",
      projectSteps: "Alur Kegiatan",
      skillStepsDescription:
        "Berikut merupakan tahapan penerapan keahlian dan kompetensi yang saya lakukan selama melaksanakan Praktik Kerja Lapangan.",
      projectStepsDescription:
        "Berikut merupakan tahapan pelaksanaan kegiatan dan tanggung jawab yang saya jalankan dalam mendukung operasional perusahaan.",
    },
    en: {
      introduction: "My Competence",
      skills: "Skills & Expertise",
      projects: "Projects & Experiences",
      procedures: "Implementation Process",
      projectSteps: "Project Workflow",
      skillStepsDescription:
        "The following are the steps I followed when applying my skills and competencies during the internship.",
      projectStepsDescription:
        "The following are the stages of activities and responsibilities I carried out to support the company's operations.",
    },
  };

  const t = labels[locale];

  return (
    <div className="flex min-h-screen flex-col">
      <MenuBar />

      <main className="flex-1 pt-[68px]">
        {/* Hero */}
        <section className="relative flex h-[45vh] min-h-[280px] w-full items-center justify-center overflow-hidden">
          <FlickeringGrid
            className="absolute inset-0 z-0 size-full"
            squareSize={4}
            gridGap={6}
            color="#6B7280"
            maxOpacity={0.5}
            flickerChance={0.1}
          />

          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center justify-center px-4">
            <h1 className="text-center font-inter text-[48px] font-bold sm:text-[56px] lg:text-[64px]">
              {competence.title}
            </h1>
          </div>
        </section>

        {/* Introduction */}
        <section className="relative w-full py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-6 font-inter text-3xl font-bold sm:text-4xl">
              {t.introduction}
            </h2>

            <p className="font-inter text-sm leading-8 text-foreground/70 sm:text-base">
              {competence.introduction}
            </p>
          </div>
        </section>

        {/* Skills */}
        <section className="relative w-full bg-secondary py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <h2 className="font-inter text-3xl font-bold sm:text-4xl">
                {t.skills}
              </h2>

              <p className="mt-4 font-inter text-sm leading-7 text-foreground/70 sm:text-base">
                {competence.skillsIntroduction}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {competence.skills.map((skill, index) => (
                <article
                  key={index}
                  className="overflow-hidden rounded-xl border border-foreground/10 bg-background transition-colors hover:border-foreground/30"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-foreground/5">
                    <Image
                      src={skillImages[index] ?? skillImages[0]}
                      alt={skill.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <span className="font-inter text-sm font-semibold text-foreground/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="mt-3 font-inter text-lg font-semibold">
                      {skill.title}
                    </h3>

                    <p className="mt-3 font-inter text-sm leading-7 text-foreground/70">
                      {skill.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skill Procedures */}
        <section className="relative w-full py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">

              <h2 className="mt-4 font-inter text-3xl font-bold sm:text-4xl">
                {t.procedures}
              </h2>

              <p className="mt-4 font-inter text-sm leading-7 text-foreground/70 sm:text-base">
                {t.skillStepsDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {competence.skills.map((skill, index) => (
                <article
                  key={index}
                  className="rounded-xl border border-foreground/10 bg-background p-6 sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-foreground/5 font-inter text-xs font-bold text-foreground/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-inter text-lg font-semibold">
                        {skill.title}
                      </h3>

                      <ol className="mt-5 space-y-4">
                        {skill.steps?.map((step, stepIndex) => (
                          <li
                            key={stepIndex}
                            className="flex items-start gap-3"
                          >
                            <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border border-foreground/15 font-inter text-[10px] text-foreground/50">
                              {stepIndex + 1}
                            </span>

                            <p className="font-inter text-sm leading-7 text-foreground/70">
                              {step}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="relative w-full py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="font-inter text-3xl font-bold sm:text-4xl">
                {t.projects}
              </h2>

              <p className="mt-4 font-inter text-sm leading-7 text-foreground/70 sm:text-base">
                {competence.projectsIntroduction}
              </p>
            </div>

            <div className="space-y-6">
              {competence.projects.map((project, index) => (
                <article
                  key={index}
                  className="border-b border-foreground/10 pb-6 last:border-b-0"
                >
                  <div className="flex items-start gap-5">
                    <span className="pt-1 font-inter text-2xl font-bold text-foreground/20">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="flex-1">
                      <h3 className="font-inter text-xl font-semibold">
                        {project.title}
                      </h3>

                      <p className="mt-3 font-inter text-sm leading-8 text-foreground/70 sm:text-base">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Project Workflow */}
        <section className="relative w-full bg-secondary py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">

              <h2 className="mt-4 font-inter text-3xl font-bold sm:text-4xl">
                {t.projectSteps}
              </h2>

              <p className="mt-4 font-inter text-sm leading-7 text-foreground/70 sm:text-base">
                {t.projectStepsDescription}
              </p>
            </div>

            <div className="space-y-10">
              {competence.projects.map((project, index) => (
                <article key={index} className="relative">
                  <div className="flex items-start gap-5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-background font-inter text-xs font-bold text-foreground/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-inter text-lg font-semibold">
                        {project.title}
                      </h3>

                      <ol className="mt-5 space-y-4">
                        {project.steps?.map((step, stepIndex) => (
                          <li
                            key={stepIndex}
                            className="flex items-start gap-3"
                          >
                            <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground/5 font-inter text-[10px] font-semibold text-foreground/50">
                              {stepIndex + 1}
                            </span>

                            <p className="font-inter text-sm leading-7 text-foreground/70">
                              {step}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {index !== competence.projects.length - 1 && (
                    <div className="ml-5 mt-6 h-6 w-px bg-foreground/10" />
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
