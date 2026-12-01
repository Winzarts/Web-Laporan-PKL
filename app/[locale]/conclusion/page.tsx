import { MenuBar } from "@/components/ui/MenuBar";
import { Footer } from "@/components/ui/Footer";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { getLocale } from "next-intl/server";
import { getMessages } from "@/il8n/getMessages";

export default async function Conclusion() {
  const currentLocale = await getLocale();
  const locale = currentLocale === "en" ? "en" : "id";

  const conclusionMessages = await getMessages("conclusion", locale);
  const impressionMessages = await getMessages(
    "impressionAndSuggestion",
    locale,
  );

  const conclusion = conclusionMessages.Conclusion;
  const impression = impressionMessages.ImpressionAndSuggestion;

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
              {conclusion.title}
            </h1>
          </div>
        </section>

        <section className="w-full px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10">
              <h2 className="mt-4 font-inter text-3xl font-bold sm:text-4xl">
                {conclusion.title}
              </h2>
            </div>

            <div className="space-y-6 font-inter text-sm leading-8 text-foreground/80 sm:text-base">
              {conclusion.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full bg-secondary px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10">
              <h2 className="mt-4 font-inter text-3xl font-bold sm:text-4xl">
                {impression.title}
              </h2>
            </div>

            <div className="rounded-2xl border border-foreground/10 bg-background/50 p-6 sm:p-10">
              <div className="space-y-6 font-inter text-sm leading-8 text-foreground/80 sm:text-base">
                {impression.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-12 border-t border-foreground/10 pt-8">
                <p className="font-inter text-sm text-foreground/60">
                  {impression.regards},
                </p>

                <p className="mt-2 font-inter text-lg font-semibold">
                  {impression.author}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
