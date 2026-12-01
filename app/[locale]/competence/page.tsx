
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
  "/competence/troubleshooting.png",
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
    },
    en: {
      introduction: "My Competence",
      skills: "Skills & Expertise",
      projects: "Projects & Experiences",
    },
  };

  const t = labels[locale];

  return (
    <div className="flex min-h-screen flex-col">
      <MenuBar />

      <main className="flex-1 pt-[68px]">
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

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
              {competence.skills.map((skill, index) => (
                <article
                  key={index}
                  className={`overflow-hidden rounded-xl border border-foreground/10 bg-background transition-colors hover:border-foreground/30 lg:col-span-2 ${
                    index === competence.skills.length - 1
                      ? "lg:col-start-3"
                      : ""
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-foreground/5">
                    <Image
                      src={skillImages[index]}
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
      </main>

      <Footer />
    </div>
  );
}
