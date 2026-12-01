import { MenuBar } from "@/components/ui/MenuBar";
import { Footer } from "@/components/ui/Footer";
import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { getLocale } from "next-intl/server";
import { getMessages } from "@/il8n/getMessages";
import Image from "next/image";

const pageLabels = {
  id: {
    companyProfile: "PROFIL PERUSAHAAN",
    vision: "VISI KAMI",
    visionTitle: "Visi Perusahaan",
    mission: "MISI KAMI",
    missionTitle: "Misi Perusahaan",
    businessAreas: "BIDANG USAHA",
    businessTitle: "Bidang Usaha",
    businessDescription:
      "Berbagai layanan dan solusi teknologi informasi yang ditawarkan oleh PT Digital Solusi Group.",
    organization: "ORGANISASI",
    organizationTitle: "Struktur Organisasi",
    organizationDescription:
      "Mengenal beberapa anggota dan peran penting dalam organisasi PT Digital Solusi Group.",
    companyLocation: "LOKASI PERUSAHAAN",
    addressTitle: "Alamat Perusahaan",
    companyLogo: "Logo PT Digital Solusi Group",
  },
  en: {
    companyProfile: "COMPANY PROFILE",
    vision: "OUR VISION",
    visionTitle: "Company Vision",
    mission: "OUR MISSION",
    missionTitle: "Company Mission",
    businessAreas: "BUSINESS AREAS",
    businessTitle: "Business Areas",
    businessDescription:
      "Various information technology services and solutions offered by PT Digital Solusi Group.",
    organization: "ORGANIZATION",
    organizationTitle: "Organizational Structure",
    organizationDescription:
      "Get to know some of the key members and their roles within PT Digital Solusi Group.",
    companyLocation: "COMPANY LOCATION",
    addressTitle: "Company Address",
    companyLogo: "PT Digital Solusi Group Logo",
  },
};

export default async function CompanyProfile() {
  const currentLocale = await getLocale();
  const locale = currentLocale === "en" ? "en" : "id";

  const messages = await getMessages("companyProfile", locale);
  const company = messages.CompanyProfile;
  const t = pageLabels[locale];

  const businessImages = [
    "/Rev/revantine-logo.png",
    "/Penjelas/pentest.webp",
    "/Penjelas/ItKonsultan.webp",
    "/Penjelas/PembuatanWebnAplikasi.jpg",
    "/Penjelas/PemasanganPerangkatSiber.jpg",
  ];

  const organizationImages = [
    "/executive-organisasion/pak-Dean.webp",
    "/executive-organisasion/pak-Noval.jpg",
    "/executive-organisasion/kak-Henry.jpg",
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <MenuBar />

      <main className="flex-1 pt-[68px]">
        <section className="relative h-[45vh] min-h-[280px] w-full overflow-hidden">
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
              {company.title}
            </h1>
          </div>
        </section>

        <section className="w-full py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <h2 className="mt-4 font-inter text-3xl font-bold sm:text-4xl">
                {company.companyName}
              </h2>

              <p className="mt-6 font-inter text-sm leading-8 text-foreground/75 sm:text-base">
                {company.description}
              </p>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative flex aspect-square w-full max-w-[320px] items-center justify-center rounded-2xl border border-foreground/10 bg-secondary p-10 sm:max-w-[380px]">
                <Image
                  src="/DSG/logo-dsg.png"
                  alt={t.companyLogo}
                  fill
                  priority
                  className="object-contain p-10"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="w-full bg-secondary py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <h2 className="mt-4 font-inter text-3xl font-bold sm:text-4xl">
              {t.visionTitle}
            </h2>

            <p className="mx-auto mt-8 max-w-4xl font-inter text-xl font-medium leading-relaxed text-foreground/80 sm:text-2xl sm:leading-relaxed">
              “{company.vision}”
            </p>
          </div>
        </section>

        <section className="w-full py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mt-4 font-inter text-3xl font-bold sm:text-4xl">
                {t.missionTitle}
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {company.mission.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-foreground/10 p-6 transition-colors hover:border-foreground/30 sm:p-8"
                >
                  <span className="font-inter text-3xl font-bold text-foreground/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="mt-5 font-inter text-sm leading-7 text-foreground/80 sm:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full bg-secondary py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="mt-4 font-inter text-3xl font-bold sm:text-4xl">
                {t.businessTitle}
              </h2>

              <p className="mt-4 max-w-2xl font-inter text-sm leading-7 text-foreground/70 sm:text-base">
                {t.businessDescription}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {company.businessAreas.map((item, index) => (
                <article
                  key={index}
                  className={`overflow-hidden rounded-xl border border-foreground/10 bg-background lg:col-span-2 ${
                    index === 4 ? "lg:col-start-2" : ""
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
                    <Image
                      src={businessImages[index]}
                      alt={item.business}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <span className="font-inter text-sm font-bold text-foreground/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="mt-3 font-inter text-lg font-bold">
                      {item.business}
                    </h3>

                    <p className="mt-4 font-inter text-sm leading-7 text-foreground/70">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mt-4 font-inter text-3xl font-bold sm:text-4xl">
                {t.organizationTitle}
              </h2>

              <p className="mx-auto mt-4 max-w-2xl font-inter text-sm leading-7 text-foreground/70 sm:text-base">
                {t.organizationDescription}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {company.organization.map((person, index) => (
                <article
                  key={index}
                  className="overflow-hidden rounded-xl border border-foreground/10"
                >
                  <div className="relative aspect-[4/3] w-full bg-secondary">
                    <Image
                      src={organizationImages[index]}
                      alt={person.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="p-6">
                    <span className="font-inter text-xs font-semibold uppercase tracking-wider text-secondary-text">
                      {person.position}
                    </span>

                    <h3 className="mt-2 font-inter text-xl font-bold">
                      {person.name}
                    </h3>

                    <p className="mt-4 font-inter text-sm leading-7 text-foreground/70">
                      {person.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full bg-secondary py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>

                <h2 className="mt-4 font-inter text-3xl font-bold sm:text-4xl">
                  {t.addressTitle}
                </h2>

                <div className="mt-6 space-y-2">
                  {company.address.map((line, index) => (
                    <p
                      key={index}
                      className="font-inter text-sm leading-7 text-foreground/75 sm:text-base"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* Location Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-foreground/10">
                <Image
                  src="/location/location.webp"
                  alt={t.companyLocation}
                  fill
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
