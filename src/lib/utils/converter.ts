export type ApiItem = {
  sourceGroup: string;
  source: string;
  description: string;
  schemaName: string;
};

export type GroupedApiItem = {
  id: number;
  title: string;
  content: string[];
  imageSrc: string;
  sourceGroup: string;
};

// Map for Thai title corresponding to sourceGroup
const sourceGroupMap: Record<string, string> = {
  CommunityStrength: "ความเข้มแข็งชุมชน",
  CommunityEconomy: "เศรษฐกิจชุมชน",
  QualityOfLife: "คุณภาพชีวิต",
  CommunityFunds: "ทุนชุมชน",
};

export function transformApiList(apiList: ApiItem[]): GroupedApiItem[] {
  const groupMap: Record<string, Set<string>> = {};

  apiList.forEach(({ sourceGroup, source }) => {
    if (!groupMap[sourceGroup]) {
      groupMap[sourceGroup] = new Set();
    }
    groupMap[sourceGroup].add(source);
  });

  return Object.entries(groupMap).map(([groupKey, sources], index) => ({
    id: index + 1,
    title: sourceGroupMap[groupKey] || groupKey,
    content: Array.from(sources),
    imageSrc: `/images/landing-page/api_${index + 1}.png`,
    sourceGroup: groupKey,
  }));
}

export type SourceItem = {
  sourceGroup: string;
  source: string;
  description: string;
  schemaName: string;
};

export type SimplifiedSourceItem = {
  sourceGroup: string;
  source: string;
  description: string;
};

// 2. Function to filter by sourceGroup
export function getSourcesByGroup(
  group: SourceItem[],
  sourceGroup: string
): SimplifiedSourceItem[] {
  return group
    .filter((item) => item.sourceGroup === sourceGroup)
    .map(({ sourceGroup, source, description }) => ({ sourceGroup, source, description }));
}

export function mapSource( source: string
): string {
  const sourceMap: Record<string, string> = {
    "CommunityStrength": "ความเข้มแข็งชุมชน",
    "CommunityEconomy": "เศรษฐกิจชุมชน",
    "QualityOfLife": "คุณภาพชีวิต",
    "CommunityFunds": "ทุนชุมชน",
  };
  return sourceMap[source] || source;
}
