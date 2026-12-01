
import Image from "next/image";
import { MenuBar } from "@/components/ui/MenuBar";
import { Footer } from "@/components/ui/Footer";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { getLocale } from "next-intl/server";
import { getMessages } from "@/il8n/getMessages";

const taskImages = [
  "/discussion/task-1.png",
  "/discussion/task-2.png",
  "/discussion/task-3.png",
];

const challengeImages = [
  "/discussion/challenge-1.png",
  "/discussion/challenge-2.png",
];

export default async function Discussion() {
  const currentLocale = await getLocale();
  const locale = currentLocale === "en" ? "en" : "id";
  const messages = await getMessages("discussion", locale);
  const discussion = messages.Discussion;

  const labels = {
    id: {
      task: "Pelaksanaan Tugas",
      learning: "Hal yang Dipelajari",
      challenge: "Tantangan Selama PKL",
    },
    en: {
      task: "Task Implementation",
      learning: "Lessons Learned",
      challenge: "Challenges During Internship",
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
              {discussion.title}
            </h1>
          </div>
        </section>

        <div className="mx-auto max-w-7xl space-y-24 px-4 py-20 sm:px-6 lg:px-8">
          <section>
            <div className="mb-10">

              <h2 className="mt-3 font-inter text-3xl font-bold sm:text-4xl">
                {t.task}
              </h2>
            </div>

            <div className="space-y-5">
              {discussion.completed.paragraph.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-inter text-sm leading-8 text-foreground/75 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {taskImages.map((src, index) => (
                <div
                  key={src}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-foreground/10 bg-secondary"
                >
                  <Image
                    src={src}
                    alt={`Dokumentasi tugas ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-10">

              <h2 className="mt-3 font-inter text-3xl font-bold sm:text-4xl">
                {t.learning}
              </h2>
            </div>

            <div className="space-y-5">
              {discussion.learned.paragraph.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-inter text-sm leading-8 text-foreground/75 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-10">

              <h2 className="mt-3 font-inter text-3xl font-bold sm:text-4xl">
                {t.challenge}
              </h2>
            </div>

            <div className="space-y-5">
              {discussion.challenges.paragraph.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-inter text-sm leading-8 text-foreground/75 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {challengeImages.map((src, index) => (
                <div
                  key={src}
                  className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-foreground/10 bg-secondary"
                >
                  <Image
                    src={src}
                    alt={`Dokumentasi tantangan ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
