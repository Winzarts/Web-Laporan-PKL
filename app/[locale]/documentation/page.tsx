
import { MenuBar } from "@/components/ui/MenuBar";
import { Footer } from "@/components/ui/Footer";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { getLocale } from "next-intl/server";
import { getMessages } from "@/il8n/getMessages";
import Image from "next/image";

const photos = [
  {
    src: "/documentation/doc-1.jpeg",
    alt: "Dokumentasi kegiatan 1",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/documentation/doc-2.jpeg",
    alt: "Dokumentasi kegiatan 2",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/documentation/doc-3.jpeg",
    alt: "Dokumentasi kegiatan 3",
    className: "",
  },
  {
    src: "/documentation/doc-4.jpeg",
    alt: "Dokumentasi kegiatan 4",
    className: "",
  },
  {
    src: "/documentation/doc-5.jpeg",
    alt: "Dokumentasi kegiatan 5",
    className: "",
  },
  {
    src: "/documentation/doc-6.jpeg",
    alt: "Dokumentasi kegiatan 6",
    className: "md:row-span-2",
  },
  {
    src: "/documentation/doc-7.jpg",
    alt: "Dokumentasi kegiatan 7",
    className: "",
  },
  {
    src: "/documentation/doc-8.jpg",
    alt: "Dokumentasi kegiatan 8",
    className: "",
  },
  {
    src: "/documentation/doc-9.jpg",
    alt: "Dokumentasi Kegiatan 9",
    className: ""
  }
];

export default async function Documentation() {
  const currentLocale = await getLocale();
  const locale = currentLocale === "en" ? "en" : "id";
  const messages = await getMessages("documentation", locale);

  return (
    <div className="flex min-h-screen flex-col">
      <MenuBar />

      <main className="flex-1 pt-[68px]">
        {/* Hero Section */}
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
              {messages.Documentation.title}
            </h1>
          </div>
        </section>

        {/* Documentation Gallery */}
        <section className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 md:auto-rows-[220px] md:grid-cols-4">
            {photos.map((photo, index) => (
              <div
                key={photo.src}
                className={`group relative overflow-hidden rounded-xl border border-foreground/10 bg-background/50 ${photo.className}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="absolute bottom-3 left-3 z-10 font-inter text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
