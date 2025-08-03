import type { Accountability, Query, SchemaOverview } from "@directus/types";
import type { Knex } from "knex";

export interface MetaServiceType {
  knex: Knex;
  accountability: Accountability | null;
  schema: SchemaOverview;

  /**
   * Retrieves metadata for a given collection based on the provided query's meta fields.
   */
  getMetaForQuery(
    collection: string,
    query: any
  ): Promise<Record<string, any> | undefined>;

  /**
   * Returns the total count of items in a collection.
   */
  totalCount(collection: string): Promise<number>;

  /**
   * Returns the count of items in a collection that match the provided query filters.
   */
  filterCount(collection: string, query: Query): Promise<number>;
}
