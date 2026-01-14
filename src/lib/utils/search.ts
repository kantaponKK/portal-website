import { useTranslations } from "next-intl";
import dataOptions from "../constants/search";
import { ApiItem, transformApiList } from "./converter";

export function searchFromDashboard(query: string, t: any) {

    const searchResults = dataOptions.filter(option => {
        const translatedLabel = t(option.labelT);
        return translatedLabel.toLowerCase().includes(query.toLowerCase());
    });

    const results = searchResults.map(option => ({
        id: option.id,
        label: option.label,
        labelT: option.labelT,
        icon: option.icon,
        url: option.url,
        page: option.page,
    }));
    return results;
}

export function searchFromApi(query: string, apiItem: ApiItem[]) {

    const apiData = query ? transformApiList(apiItem) : [];

    const filteredData = apiData.filter(
        (item) =>
          item.title.toLowerCase().includes(query ?? "") ||
          item.content.some((c: string) =>
            c.toLowerCase().includes(query ?? "")
          )
      );

    console.log("Filtered API Data:", filteredData);

    return filteredData;
}

export function addPageAttribute(options: any[], page: string) {
    return options.map(item => ({ ...item, page }));
}