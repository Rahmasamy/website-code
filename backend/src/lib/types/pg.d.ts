// Minimal typing for the parts of `pg` used directly (pg ships without types; knex bundles the driver).
declare module "pg" {
    export const types: {
        setTypeParser(typeId: number, parser: (value: string) => unknown): void;
    };
}
