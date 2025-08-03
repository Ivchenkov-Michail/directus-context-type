import type {
  Accountability,
  Collection,
  SchemaOverview,
} from "@directus/types";
import type { Knex } from "knex";
import type { Keyv } from "keyv";
import type { MutationOptions } from "../types";
import type { RawCollection } from "../types";

export interface CollectionsServiceType {
  knex: Knex;
  accountability: Accountability | null;
  schema: SchemaOverview;
  cache: Keyv<any> | null;
  systemCache: Keyv<any>;

  /**
   * Creates a single new collection.
   */
  createOne(payload: RawCollection, opts?: MutationOptions): Promise<string>;

  /**
   * Creates multiple new collections.
   */
  createMany(
    payloads: RawCollection[],
    opts?: MutationOptions
  ): Promise<string[]>;

  /**
   * Reads all collections.
   */
  readByQuery(): Promise<Collection[]>;

  /**
   * Reads a single collection by name.
   */
  readOne(collectionKey: string): Promise<Collection>;

  /**
   * Reads multiple collections by name.
   */
  readMany(collectionKeys: string[]): Promise<Collection[]>;

  /**
   * Updates a single collection by name.
   */
  updateOne(
    collectionKey: string,
    data: Partial<Collection>,
    opts?: MutationOptions
  ): Promise<string>;

  /**
   * Updates multiple collections in a single transaction.
   */
  updateBatch(
    data: Partial<Collection>[],
    opts?: MutationOptions
  ): Promise<string[]>;

  /**
   * Updates multiple collections by name.
   */
  updateMany(
    collectionKeys: string[],
    data: Partial<Collection>,
    opts?: MutationOptions
  ): Promise<string[]>;

  /**
   * Deletes a single collection by name.
   */
  deleteOne(collectionKey: string, opts?: MutationOptions): Promise<string>;

  /**
   * Deletes multiple collections by name.
   */
  deleteMany(
    collectionKeys: string[],
    opts?: MutationOptions
  ): Promise<string[]>;
}
