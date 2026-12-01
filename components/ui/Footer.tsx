import {
  siGithub,
  siInstagram,
  siFacebook,
  siX,
  siThreads,
} from "simple-icons";
import { useLocale } from "next-intl";

export function Footer() {
  const locale = useLocale();

  const content = {
    id: {
      title: "Mari Terhubung",
      description: "Jangan ragu untuk menghubungi saya untuk kolaborasi atau sekadar berbincang.",
      email: "Email",
      whatsapp: "WhatsApp",
      copyright: "Hak cipta dilindungi.",
      school: "Program Keahlian Rekayasa Perangkat Lunak",
    },
    en: {
      title: "Let's Connect",
      description: "Feel free to reach out for collaborations or just a friendly chat.",
      email: "Email",
      whatsapp: "WhatsApp",
      copyright: "All rights reserved.",
      school: "Software Engineering Program",
    },
  };

  const t = content[locale === "en" ? "en" : "id"];

  const socials = [
    { name: "Github", Url: "https://github.com/Winzarts", icon: siGithub },
    { name: "Instagram", Url: "https://www.instagram.com/winzartskmb/", icon: siInstagram },
    { name: "Facebook", Url: "https://www.facebook.com/winzarts", icon: siFacebook },
    { name: "X", Url: "https://x.com/winzarts", icon: siX },
    { name: "Threads", Url: "https://www.threads.com/@winzarts", icon: siThreads },
  ];

  const contacts = [
    { name: "email", value: "prayogamajastam9@gmail.com", Url: "mailto:prayogamajastam9@gmail.com" },
    { name: "Whatsapp", value: "+62 895-1594-7987", url: "https://wa.me/6289515947987" },
  ];

  return (
    <footer
      id="footer"
      className="py-12 border-t border-foreground/10 bg-background"
    >
      <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-8 md:gap-12">
          <div className="order-1 flex items-center justify-center gap-8 md:order-none md:justify-start space-y-4">
            <img
              src="/sekolah/logo_sekolah.png"
              alt="School_Image"
              width={120}
              height={120}
              className="h-20 w-20 object-contain sm:h-24 sm:w-24 md:h-[120px] md:w-[120px] fill"
            />
            <img
              src="/sekolah/logo_rpl.png"
              alt="Major_School_Image"
              width={120}
              height={120}
              className="h-20 w-20 object-contain sm:h-24 sm:w-24 md:hidden fill"
            />
          </div>

          <div className="order-3 flex flex-col space-y-2 md:order-none md:flex-1 items-center justify-center font-inter">
            <h2 className="text-2xl font-bold text-foreground">
              {t.title}
            </h2>

            <p className="text-secondary-text text-center font-inter">
              {t.description}
            </p>

            {contacts.map((contact) => (
              <div key={contact.name} className="text-sm">
                <span className="mr-2 font-semibold text-foreground/80">
                  {contact.name}
                </span>
                <a
                  href={contact.Url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground/60 transition-colors hover:text-accent"
                >
                  {contact.value}
                </a>
              </div>
            ))}

            <div className="flex flex-row gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                    <path d={social.icon.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="order-2 hidden md:order-none md:block space-y-4">
            <img
              src="/sekolah/logo_rpl.png"
              alt="School_Image"
              width={120}
              height={120}
              className="object-contain"
            />
          </div>
        </div>
        <div className="mt-6 pt-8 border-t border-foreground/5 text-center text-foreground/40 text-sm font-inter">
          <p>&copy; 2026 Prayoga Majasta Mahendra. {t.copyright}</p>
          <p>SMKN 8 Malang | {t.school}</p>
        </div>
      </div>
    </footer>
  );
}
