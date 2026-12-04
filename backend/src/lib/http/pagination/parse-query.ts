import {ValidationError} from "../../error/AppError";
import {FILTER_OPERATORS, FilterOperator, FilterParams, PaginationParams, SORT_ORDERS, SortOrder} from "./cursor-pagination";

export const DEFAULT_PAGE_LIMIT = 20;
export const MAX_PAGE_LIMIT = 100;
const MAX_IN_VALUES = 50;

/** Reserved query keys that are never treated as filters. */
const RESERVED_KEYS = new Set(['cursor', 'limit', 'sortBy', 'sortOrder']);

/**
 * Whitelist for one list endpoint: maps public API field names to database columns and the operators
 * each field allows. Anything not listed is rejected.
 *
 * Example: { price: { column: 'price_minor', operators: ['gte', 'lte'] } }
 */
export type FieldWhitelist = Record<string, {column: string; operators: readonly FilterOperator[]}>;

export interface ListQueryOptions {
    filterable: FieldWhitelist;
    sortable: Record<string, string>;
    defaultSort: {field: string; order: SortOrder};
}

/**
 * Parses `?limit=20&cursor=...&sortBy=createdAt&sortOrder=desc&createdAt[gte]=2025-01-01&price[lte]=20`.
 * Requires Express "extended" query parsing (enabled in app.ts).
 */
export function parseListQuery(query: Record<string, unknown>, options: ListQueryOptions): {
    pagination: PaginationParams;
    filters: FilterParams[];
} {
    return {
        pagination: parsePagination(query, options),
        filters: parseFilters(query, options.filterable),
    };
}

export function parsePagination(query: Record<string, unknown>, options: Pick<ListQueryOptions, 'sortable' | 'defaultSort'>): PaginationParams {
    const rawLimit = query.limit === undefined ? DEFAULT_PAGE_LIMIT : Number(query.limit);
    if (!Number.isInteger(rawLimit) || rawLimit < 1) {
        throw new ValidationError(`limit must be an integer between 1 and ${MAX_PAGE_LIMIT}`);
    }

    const sortField = query.sortBy === undefined ? options.defaultSort.field : String(query.sortBy);
    const sortColumn = options.sortable[sortField];
    if (!sortColumn) {
        throw new ValidationError(`sortBy must be one of: ${Object.keys(options.sortable).join(', ')}`);
    }

    const sortOrder = query.sortOrder === undefined ? options.defaultSort.order : String(query.sortOrder);
    if (!SORT_ORDERS.includes(sortOrder as SortOrder)) {
        throw new ValidationError(`sortOrder must be one of: ${SORT_ORDERS.join(', ')}`);
    }

    return {
        cursor: typeof query.cursor === 'string' && query.cursor.length > 0 ? query.cursor : undefined,
        limit: Math.min(rawLimit, MAX_PAGE_LIMIT),
        sortField,
        sortColumn,
        sortOrder: sortOrder as SortOrder,
    };
}

export function parseFilters(query: Record<string, unknown>, whitelist: FieldWhitelist): FilterParams[] {
    const filters: FilterParams[] = [];

    for (const [field, raw] of Object.entries(query)) {
        if (RESERVED_KEYS.has(field)) continue;

        const rule = whitelist[field];
        if (!rule) {
            throw new ValidationError(`Filtering by "${field}" is not supported`);
        }

        // `?status=active` is shorthand for `?status[eq]=active`.
        const conditions = typeof raw === 'object' && raw !== null && !Array.isArray(raw)
            ? Object.entries(raw as Record<string, unknown>)
            : [['eq', raw] as const];

        for (const [operator, value] of conditions) {
            if (!FILTER_OPERATORS.includes(operator as FilterOperator) || !rule.operators.includes(operator as FilterOperator)) {
                throw new ValidationError(`Operator "${operator}" is not allowed for "${field}"`);
            }
            if (typeof value !== 'string' && !Array.isArray(value)) {
                throw new ValidationError(`Invalid value for "${field}[${operator}]"`);
            }
            const values = Array.isArray(value) ? value.map(String) : value;
            if (operator === 'in' && (Array.isArray(values) ? values : values.split(',')).length > MAX_IN_VALUES) {
                throw new ValidationError(`"${field}[in]" accepts at most ${MAX_IN_VALUES} values`);
            }
            filters.push({column: rule.column, operator: operator as FilterOperator, value: values});
        }
    }
    return filters;
}
