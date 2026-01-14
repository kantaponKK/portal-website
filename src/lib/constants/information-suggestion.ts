export interface CardData {
    index?: number; // Optional index for ordering
    imageUrl: string;
    title: string;
    number: number;
    unit: string;
    buttonLabel: string;
    onButtonClick: () => void;
}

interface GenerateCardsDataParams {
    t: (key: string) => string;
    router: ReturnType<typeof import("@/i18n/navigation").useRouter>;
  }
  
  export const generateCardsData = ({ t, router }: GenerateCardsDataParams): CardData[] => [
    {
      index: 1,
      imageUrl: "/images/services/data-development/12.png",
      title: t("headerItem1"),
      number: 13071798,
      unit: t("household"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "12" } }),
    },
    {
      index: 2,
      imageUrl: "/images/services/data-development/12.png",
      title: t("headerItem2"),
      number: 94928,
      unit: t("baht"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "12" } }),
    },
    {
      index: 3,
      imageUrl: "/images/services/data-development/12.png",
      title: t("headerItem3"),
      number: 57406,
      unit: t("baht"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "12" } }),
    },
    {
      index: 4,
      imageUrl: "/images/services/data-development/12.png",
      title: t("headerItem4"),
      number: 23917,
      unit: t("household"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "12" } }),
    },
    {
      index: 5,
      imageUrl: "/images/services/data-development/12.png",
      title: t("headerItem5"),
      number: 8.80,
      unit: '',
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "12" } }),
    },
    {
      index: 6,
      imageUrl: "/images/services/data-development/17.png",
      title: t("headerItem6"),
      number: 3680,
      unit: t("place"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "17" } }),
    },
    {
      index: 7,
      imageUrl: "/images/services/data-development/6.png",
      title: t("headerItem7"),
      number: 20590,
      unit: t("household"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "6" } }),
    },
    {
      index: 8,
      imageUrl: "/images/services/data-development/7.png",
      title: t("headerItem8"),
      number: 30827,
      unit: t("group"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "7" } }),
    },
    {
      index: 9,
      imageUrl: "/images/services/data-development/14.png",
      title: t("headerItem9"),
      number: 329717,
      unit: t("millionBaht"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "14" } }),
    },
    {
      index: 10,
      imageUrl: "/images/services/data-development/23.png",
      title: t("headerItem10"),
      number: 268310,
      unit: t("millionBaht"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "23" } }),
    },
    {
      index: 11,
      imageUrl: "/images/services/data-development/15.png",
      title: t("headerItem11"),
      number: 41543,
      unit: t("place"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "15" } }),
    },
    {
      index: 12,
      imageUrl: "/images/services/data-development/15.png",
      title: t("headerItem12"),
      number: 29622,
      unit: t("baht"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "15" } }),
    },
    {
      index: 13,
      imageUrl: "/images/services/data-development/4.png",
      title: t("headerItem13"),
      number: 585,
      unit: t("plan"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "4" } }),
    },
    {
      index: 14,
      imageUrl: "/images/services/data-development/13.png",
      title: t("headerItem14"),
      number: 212,
      unit: t("place"),
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "13" } }),
    },
    {
      index: 15,
      imageUrl: "/images/services/data-development/13.png",
      title: t("headerItem15"),
      number: 96.20,
      unit: "",
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "13" } }),
    },
    {
      index: 16,
      imageUrl: "/images/services/data-development/13.png",
      title: t("headerItem16"),
      number: 99.84,
      unit: "",
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "13" } }),
    },
    {
      index: 17,
      imageUrl: "/images/services/data-development/13.png",
      title: t("headerItem17"),
      number: 1.73,
      unit: "",
      buttonLabel: t("seeMore"),
      onButtonClick: () =>
        router.push({ pathname: "/services/data-development", query: { dashboard: "13" } }),
    },
  ];