
const messageLoaders = {
    home: {
        id: () => import("@/messages/id/home.json"),
        en: () => import("@/messages/en/home.json"),
    },
    about: {
        id: () => import("@/messages/id/about.json"),
        en: () => import("@/messages/en/about.json"),
    },
    introduction: {
        id: () => import("@/messages/id/introduction.json"),
        en: () => import("@/messages/en/introduction.json"),
    },
    companyProfile: {
        id: () => import("@/messages/id/companyProfile.json"),
        en: () => import("@/messages/en/companyProfile.json"),
    },
    competence: {
        id: () => import("@/messages/id/competence.json"),
        en: () => import("@/messages/en/competence.json"),
    },
    benefit: {
        id: () => import("@/messages/id/benefit.json"),
        en: () => import("@/messages/en/benefit.json"),
    },
    discussion: {
        id: () => import("@/messages/id/discussion.json"),
        en: () => import("@/messages/en/discussion.json"),
    },
    conclusion: {
        id: () => import("@/messages/id/conclusion.json"),
        en: () => import("@/messages/en/conclusion.json"),
    },
    impressionAndSuggestion: {
        id: () => import("@/messages/id/impressionAndSuggestion.json"),
        en: () => import("@/messages/en/impressionAndSuggestion.json"),
    },
    documentation: {
        id: () => import("@/messages/id/documentation.json"),
        en: () => import("@/messages/en/documentation.json"),
    },
};

type Page = keyof typeof messageLoaders;
type Locale = "id" | "en";

type Messages<P extends Page> =
    Awaited<ReturnType<(typeof messageLoaders)[P][Locale]>>["default"];

export async function getMessages<P extends Page>(
    page: P,
    locale: Locale
): Promise<Messages<P>> {
    return (await messageLoaders[page][locale]()).default as Messages<P>;
}
