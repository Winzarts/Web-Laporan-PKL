import { MenuBar } from "@/components/ui/MenuBar";
import { Footer } from "@/components/ui/Footer";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { getLocale } from "next-intl/server";
import { getMessages } from "@/il8n/getMessages";

export default async function introduction() {
  const currentLocale = await getLocale();
  const locale = currentLocale === "en" ? "en" : "id";
  const messages = await getMessages("introduction", locale);

  const intro = messages.Introduction;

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
            <h1 className="font-inter text-center text-[48px] font-bold sm:text-[56px] lg:text-[64px]">
              {intro.title}
            </h1>
          </div>
        </section>

        <section className="w-full px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10">

              <h2 className="font-inter text-3xl font-bold sm:text-4xl">
                {intro.background.title}
              </h2>
            </div>

            <div className="space-y-6 font-inter text-sm leading-8 text-foreground/80 sm:text-base">
              {intro.background.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full bg-secondary px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">

              <h2 className="font-inter text-3xl font-bold sm:text-4xl">
                {intro.objectives.title}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {intro.objectives.items.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-5 rounded-xl border border-foreground/10 bg-background/50 p-6 transition-colors hover:border-foreground/30"
                >
                  <span className="font-inter text-2xl font-bold text-foreground/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="font-inter text-sm leading-7 text-foreground/80 sm:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">

              <h2 className="font-inter text-3xl font-bold sm:text-4xl">
                {intro.benefits.title}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {intro.benefits.items.map((item, index) => (
                <div
                  key={index}
                  className={`rounded-xl border border-foreground/10 p-6 transition-colors hover:border-foreground/30 lg:col-span-2 ${
                    index === 3 ? "lg:col-start-2" : ""
                  } ${index === 4 ? "lg:col-start-4" : ""}`}
                >
                  <span className="mb-5 block font-inter text-2xl font-bold text-foreground/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="font-inter text-sm leading-7 text-foreground/80 sm:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
