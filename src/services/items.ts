import type {
  Accountability,
  Item as AnyItem,
  PrimaryKey,
  Query,
  SchemaOverview,
} from "@directus/types";
import type { Knex } from "knex";
import type { Keyv } from "keyv";

import {
  AbstractServiceOptions,
  MutationOptions,
  QueryOptions,
} from "../types";

export interface ItemsServiceType<
  Item extends AnyItem = AnyItem,
  Collection extends string = string
> {
  collection: Collection;
  knex: Knex;
  accountability: Accountability | null;
  eventScope: string;
  schema: SchemaOverview;
  cache: Keyv<any> | null;
  nested: string[];

  /**
   * Creates a fork of the current service with new options.
   */
  fork(options?: Partial<AbstractServiceOptions>): ItemsServiceType<Item>;

  /**
   * Creates a mutation tracker to monitor the number of mutations.
   */
  createMutationTracker(initialCount?: number): {
    trackMutations(count: number): void;
    getCount(): number;
  };

  /**
   * Retrieves primary keys based on a query.
   */
  getKeysByQuery(query: Query): Promise<PrimaryKey[]>;

  /**
   * Creates a single new item.
   */
  createOne(data: Partial<Item>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Creates multiple new items.
   */
  createMany(
    data: Partial<Item>[],
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Reads items based on a query.
   */
  readByQuery(query: Query, opts?: QueryOptions): Promise<Item[]>;

  /**
   * Reads a single item by primary key.
   */
  readOne(key: PrimaryKey, query?: Query, opts?: QueryOptions): Promise<Item>;

  /**
   * Reads multiple items by primary keys.
   */
  readMany(
    keys: PrimaryKey[],
    query?: Query,
    opts?: QueryOptions
  ): Promise<Item[]>;

  /**
   * Updates multiple items based on a query.
   */
  updateByQuery(
    query: Query,
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Updates a single item by primary key.
   */
  updateOne(
    key: PrimaryKey,
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey>;

  /**
   * Updates multiple items in a batch.
   */
  updateBatch(
    data: Partial<Item>[],
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Updates multiple items by primary keys with the same changes.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Upserts a single item (creates if it doesn't exist, updates if it does).
   */
  upsertOne(
    payload: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey>;

  /**
   * Upserts multiple items.
   */
  upsertMany(
    payloads: Partial<Item>[],
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Deletes multiple items based on a query.
   */
  deleteByQuery(query: Query, opts?: MutationOptions): Promise<PrimaryKey[]>;

  /**
   * Deletes a single item by primary key.
   */
  deleteOne(key: PrimaryKey, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Deletes multiple items by primary keys.
   */
  deleteMany(keys: PrimaryKey[], opts?: MutationOptions): Promise<PrimaryKey[]>;

  /**
   * Reads a collection as a singleton (returns one record or defaults).
   */
  readSingleton(query: Query, opts?: QueryOptions): Promise<Partial<Item>>;

  /**
   * Upserts a collection as a singleton (creates or updates a single record).
   */
  upsertSingleton(
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey>;
}
