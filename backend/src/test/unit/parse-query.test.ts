import {DEFAULT_PAGE_LIMIT, ListQueryOptions, MAX_PAGE_LIMIT, parseListQuery} from "../../lib/http/pagination/parse-query";
import {ValidationError} from "../../lib/error/AppError";

const options: ListQueryOptions = {
    filterable: {
        createdAt: {column: "created_at", operators: ["gte", "lte"]},
        price: {column: "price_minor", operators: ["gte", "lte", "eq"]},
        status: {column: "status", operators: ["eq", "in"]},
    },
    sortable: {createdAt: "created_at", price: "price_minor"},
    defaultSort: {field: "createdAt", order: "desc"},
};

describe("parseListQuery", () => {
    it("applies defaults", () => {
        const {pagination, filters} = parseListQuery({}, options);

        expect(pagination).toEqual({
            cursor: undefined,
            limit: DEFAULT_PAGE_LIMIT,
            sortField: "createdAt",
            sortColumn: "created_at",
            sortOrder: "desc",
        });
        expect(filters).toEqual([]);
    });

    it("parses whitelisted bracket filters and maps them to columns", () => {
        const {filters} = parseListQuery({
            createdAt: {gte: "2025-01-01"},
            price: {lte: "20"},
            status: "active",
        }, options);

        expect(filters).toEqual([
            {column: "created_at", operator: "gte", value: "2025-01-01"},
            {column: "price_minor", operator: "lte", value: "20"},
            {column: "status", operator: "eq", value: "active"},
        ]);
    });

    it("caps the page size", () => {
        expect(parseListQuery({limit: "5000"}, options).pagination.limit).toBe(MAX_PAGE_LIMIT);
    });

    it.each([
        [{limit: "abc"}],
        [{limit: "0"}],
        [{sortBy: "password_hash"}],
        [{sortOrder: "sideways"}],
        [{role: "admin"}],
        [{price: {like: "1"}}],
        [{createdAt: {eq: "2025-01-01"}}],
        [{status: {in: Array.from({length: 51}, (_, i) => String(i))}}],
    ])("rejects %p", (query) => {
        expect(() => parseListQuery(query, options)).toThrow(ValidationError);
    });
});
