import { GridSortModel } from "@mui/x-data-grid";

export interface DynamicObject {
    [key: string]: string | number | boolean | undefined;
}
export interface QueryFilter {
    filter: Partial<Filter> | null,
    sort: GridSortModel | null,
}
export interface Sort {
    field: string,
    sort: string,
}

export interface Filter {
    category: string | undefined,
    sourceName: string | undefined,
    method: string | undefined,
}
interface DateRange {
    start: string,
    end: string,
}


export function createDynamicFilter(query: Partial<QueryFilter>): DynamicObject {

    const dynamicFilter: DynamicObject = {};

    // if (query.take !== undefined) {
    //     dynamicFilter.take = query.take;
    // }
    // if (query.skip !== undefined) {
    //     dynamicFilter.skip = query.skip;
    // }

    const filter = query.filter
    const sort = query.sort

    if (sort && Array.isArray(sort) && sort.length > 0) {
        const sortquery = sort[0];
        const orderBy = sortOrder.get(`${sortquery.field}`);
        if (orderBy && sortquery.sort) {
            dynamicFilter.orderBy = orderBy;
            dynamicFilter.sortOrder = sortquery.sort.toUpperCase();
        }
    }

    if (filter) {
        Object.keys(filter).forEach(key => {
            const value = filter[key as keyof Filter];
            if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
                dynamicFilter[key] = value;
            }
        });
    }
    return dynamicFilter;
}

const sortOrder = new Map<string, string>([
    ["status", "status"],
]);


// function removeUser(input: string) {
//     return `${(input.replaceAll(" User", "")).toLowerCase()}`;

// }
