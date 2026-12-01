
import { MenuBar } from "@/components/ui/MenuBar";
import { Footer } from "@/components/ui/Footer";
import { getMessages } from "@/il8n/getMessages";
import { getLocale } from "next-intl/server";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import Image from "next/image";

const biodataLabels = {
  id: {
    title: "Biodata",
    fullname: "Nama Lengkap",
    ttl: "Tempat, Tanggal Lahir",
    address: "Alamat",
    gender: "Jenis Kelamin",
    religion: "Agama",
    school: "Sekolah",
    class: "Kelas",
    internship: "Tempat PKL",
    duration: "Durasi PKL",
  },
  en: {
    title: "Personal Information",
    fullname: "Full Name",
    ttl: "Place, Date of Birth",
    address: "Address",
    gender: "Gender",
    religion: "Religion",
    school: "School",
    class: "Class",
    internship: "Internship Location",
    duration: "Internship Duration",
  },
};

export default async function AboutMe() {
  const currentLocale = await getLocale();
  const locale = currentLocale === "en" ? "en" : "id";
  const messages = await getMessages("about", locale);
  const t = biodataLabels[locale];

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
              {messages.About.title}
            </h1>
          </div>
        </section>

        {/* Biodata Section */}
        <section className="relative w-full py-12 sm:py-16 lg:py-20">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-12 lg:px-8">
            {/* Profile Picture */}
            <div className="relative h-40 w-32 shrink-0 overflow-hidden rounded-xl border border-foreground/10 sm:h-52 sm:w-40 lg:h-80 lg:w-64">
              <Image
                src="/Profile/RealProfile.jpg"
                alt="Foto Biodata"
                fill
                sizes="(max-width: 1024px) 160px, 256px"
                className="object-cover"
              />
            </div>

            {/* Biodata */}
            <div className="w-full min-w-0 flex-1">
              <h2 className="mb-6 font-inter text-2xl font-bold sm:text-3xl">
                {t.title}
              </h2>

              <div className="space-y-4">
                {[
                  [t.fullname, messages.About.Biodata.fullname],
                  [t.ttl, messages.About.Biodata.ttl],
                  [t.address, messages.About.Biodata.address],
                  [t.gender, messages.About.Biodata.gender],
                  [t.religion, messages.About.Biodata.agama],
                  [t.school, messages.About.Biodata.sekolah],
                  [t.class, messages.About.Biodata.kelas],
                  [t.internship, messages.About.Biodata.internplace],
                  [t.duration, messages.About.Biodata.time],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-3 border-b border-foreground/10 pb-3 text-sm sm:text-base"
                  >
                    <span className="font-inter text-secondary-text">
                      {label}
                    </span>
                    <span className="font-inter font-medium text-foreground break-words">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section className="relative w-full overflow-hidden bg-secondary px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_280px] lg:gap-16">
            {/* Description */}
            <div className="order-2 lg:order-1">
              <h2 className="mb-6 font-inter text-2xl font-bold sm:text-3xl">
                Tentang Saya
              </h2>

              <div className="space-y-5 font-inter text-sm leading-relaxed text-foreground/80 sm:text-base">
                {messages.About.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Introduction Picture */}
            <div className="order-1 flex justify-center lg:order-2">
              <div className="relative h-40 w-32 overflow-hidden rounded-xl border border-foreground/10 sm:h-52 sm:w-40 lg:h-80 lg:w-full">
                <Image
                  src="/Profile/MyPicture.jpg"
                  alt="Foto Perkenalan"
                  fill
                  sizes="(max-width: 1024px) 160px, 280px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
