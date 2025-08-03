import type {
  Accountability,
  Relation,
  RelationMeta,
  SchemaOverview,
} from "@directus/types";
import type { Knex } from "knex";
import type { Keyv } from "keyv";
import type { MutationOptions, QueryOptions } from "../types";
import type { ItemsServiceType } from "./items";
import { ForeignKey, SchemaInspector } from "@directus/schema";

export interface RelationsServiceType {
  knex: Knex;
  schemaInspector: SchemaInspector;
  accountability: Accountability | null;
  schema: SchemaOverview;
  relationsItemService: ItemsServiceType<RelationMeta>;
  systemCache: Keyv<any>;
  schemaCache: Keyv<any>;
  helpers: {
    date: any;
    st: any;
    schema: any;
    sequence: any;
    number: any;
    capabilities: any;
  };

  /**
   * Retrieves foreign key constraints for a specific collection or all collections.
   */
  foreignKeys(collection?: string): Promise<ForeignKey[]>;

  /**
   * Retrieves all relations, optionally filtered by collection, with optional query options and cache bypass.
   */
  readAll(
    collection?: string,
    opts?: QueryOptions,
    bypassCache?: boolean
  ): Promise<Relation[]>;

  /**
   * Retrieves a single relation by collection and field.
   */
  readOne(collection: string, field: string): Promise<Relation>;

  /**
   * Creates a new relationship or foreign key constraint.
   */
  createOne(relation: Partial<Relation>, opts?: MutationOptions): Promise<void>;

  /**
   * Updates an existing foreign key constraint or relation metadata.
   */
  updateOne(
    collection: string,
    field: string,
    relation: Partial<Relation>,
    opts?: MutationOptions
  ): Promise<void>;

  /**
   * Deletes an existing relationship by collection and field.
   */
  deleteOne(
    collection: string,
    field: string,
    opts?: MutationOptions
  ): Promise<void>;
}
