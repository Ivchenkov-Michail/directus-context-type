import type { Item, ItemPermissions, PrimaryKey, Query } from "@directus/types";
import type { MutationOptions, QueryOptions } from "../types";
import type { ItemsServiceType } from "./items";

export interface PermissionsServiceType extends ItemsServiceType {
  /**
   * Reads permissions by query, applying minimal app permissions if applicable.
   */
  readByQuery(query: Query, opts?: QueryOptions): Promise<Partial<Item>[]>;

  /**
   * Creates a single permission and clears system caches.
   */
  createOne(data: Partial<Item>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Creates multiple permissions and clears system caches.
   */
  createMany(
    data: Partial<Item>[],
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Updates multiple permissions in a batch and clears system caches.
   */
  updateBatch(
    data: Partial<Item>[],
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Updates multiple permissions by their primary keys and clears system caches.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Upserts multiple permissions and clears system caches.
   */
  upsertMany(
    payloads: Partial<Item>[],
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Deletes multiple permissions by their primary keys and clears system caches.
   */
  deleteMany(keys: PrimaryKey[], opts?: MutationOptions): Promise<PrimaryKey[]>;

  /**
   * Retrieves item permissions for a specific collection and optional item ID.
   */
  getItemPermissions(
    collection: string,
    primaryKey?: string
  ): Promise<ItemPermissions>;
}
