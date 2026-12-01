import { MenuBar } from "@/components/ui/MenuBar";
import { Footer } from "@/components/ui/Footer";
import { GlobeBackground } from "@/components/widgets/GlobeBackground";
import { getMessages } from "@/il8n/getMessages";
import { getLocale } from "next-intl/server";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import Image from "next/image";

export default async function Home() {
  const currentLocale = await getLocale();
  const locale = currentLocale === "en" ? "en" : "id";
  const messages = await getMessages("home", locale);

  return (
    <div className="flex min-h-screen flex-col">
      <MenuBar />

      <main className="flex-1 pt-[68px]">
        {/* Hero Section */}
        <section className="relative flex h-[calc(100svh-68px)] w-full items-center overflow-hidden">
          <FlickeringGrid
            className="absolute inset-0 z-0 size-full"
            squareSize={4}
            gridGap={6}
            color="#6B7280"
            maxOpacity={0.5}
            flickerChance={0.1}
          />

          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
            <GlobeBackground />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex w-full max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
              {/* Company Logo */}
              <div className="mb-5 flex size-16 items-center justify-center rounded-full border border-foreground/20 bg-background/90 p-2.5 shadow-xl backdrop-blur-md sm:mb-6 sm:size-20 sm:p-3 lg:size-24">
                <Image
                  src="/DSG/dsg.png"
                  alt="Logo Perusahaan"
                  width={112}
                  height={112}
                  className="size-full object-contain"
                  priority
                />
              </div>

              {/* Heading and Title */}
              <h1 className="w-full font-inter text-[28px] font-bold leading-tight sm:text-[38px] lg:text-[44px]">
                {messages.Home.heading}
              </h1>

              <h2 className="mt-2 w-full font-inter text-[20px] font-bold sm:text-[22px] lg:text-[26px]">
                {messages.Home.title}
              </h2>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="flex min-h-[calc(100svh-84px)] items-center justify-center overflow-hidden bg-secondary">
          <div className="mx-auto flex min-h-[calc(100svh-196px)] w-full max-w-7xl items-center justify-center px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-center text-center">
              <h2 className="font-inter text-[16px] font-semibold sm:text-[20px] lg:text-[24px]">
                {messages.Home.paragraphs}
              </h2>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
