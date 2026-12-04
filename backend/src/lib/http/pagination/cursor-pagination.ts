import {Knex} from "knex";

export const SORT_ORDERS = ['asc', 'desc'] as const;
export type SortOrder = (typeof SORT_ORDERS)[number];

export const FILTER_OPERATORS = ['eq', 'gt', 'gte', 'lt', 'lte', 'in', 'like'] as const;
export type FilterOperator = (typeof FILTER_OPERATORS)[number];

export interface PaginationParams {
    cursor?: string;
    limit: number;
    /** Database column to sort by (already mapped from the whitelisted API field). */
    sortColumn: string;
    /** API field name of the sort column, used to read the cursor value from result rows. */
    sortField: string;
    sortOrder: SortOrder;
}

export interface FilterParams {
    /** Database column (already mapped from the whitelisted API field). */
    column: string;
    operator: FilterOperator;
    value: string | string[];
}

export interface PaginationMeta {
    nextCursor: string | null;
    hasMore: boolean;
    count: number;
}

const LIKE_WILDCARDS = /[\\%_]/g;

export function applyCursorPagination(query: Knex.QueryBuilder, params: PaginationParams): Knex.QueryBuilder {
    if (params.cursor) {
        const op = params.sortOrder === 'asc' ? '>' : '<';
        let cursorVal: string | Date = params.cursor;
        // Parse date strings to Date objects to prevent timezone parsing errors in pg.
        if (isNaN(Number(cursorVal)) && !isNaN(Date.parse(cursorVal))) {
            cursorVal = new Date(cursorVal);
        }
        query = query.where(params.sortColumn, op, cursorVal);
    }
    // Fetch one extra row to know whether another page exists.
    return query.orderBy(params.sortColumn, params.sortOrder).limit(params.limit + 1);
}

export function applyFilters(query: Knex.QueryBuilder, filters: FilterParams[]): Knex.QueryBuilder {
    for (const filter of filters) {
        const value = filter.value;
        switch (filter.operator) {
            case 'eq': query.where(filter.column, value); break;
            case 'gt': query.where(filter.column, '>', value); break;
            case 'gte': query.where(filter.column, '>=', value); break;
            case 'lt': query.where(filter.column, '<', value); break;
            case 'lte': query.where(filter.column, '<=', value); break;
            case 'in': query.whereIn(filter.column, Array.isArray(value) ? value : String(value).split(',')); break;
            case 'like': {
                const escaped = String(value).replace(LIKE_WILDCARDS, (char) => `\\${char}`);
                query.whereILike(filter.column, `%${escaped}%`);
                break;
            }
        }
    }
    return query;
}

export function buildPaginationResult<T extends object>(rows: T[], params: PaginationParams): {data: T[], meta: PaginationMeta} {
    const hasMore = rows.length > params.limit;
    const data = hasMore ? rows.slice(0, params.limit) : rows;
    let nextCursor: string | null = null;

    if (hasMore && data.length > 0) {
        const lastValue = (data[data.length - 1] as Record<string, unknown>)[params.sortField];
        if (lastValue instanceof Date) {
            nextCursor = lastValue.toISOString();
        } else if (lastValue !== undefined && lastValue !== null) {
            nextCursor = String(lastValue);
        }
    }

    return {data, meta: {nextCursor, hasMore, count: data.length}};
}
