import type { Item, PrimaryKey, Query } from "@directus/types";
import type { MutationOptions } from "../types";
import type { ItemsServiceType } from "./items";

export interface VersionsServiceType extends ItemsServiceType {
  /**
   * Creates a single version, validating the data and ensuring no duplicate key exists.
   */
  createOne(data: Partial<Item>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Creates multiple versions, ensuring no duplicate key-collection-item combinations.
   */
  createMany(
    data: Partial<Item>[],
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Updates multiple versions, restricting updates to key and name fields and ensuring no duplicates.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Retrieves the main item for a given collection and item ID, with optional query parameters.
   */
  getMainItem(
    collection: string,
    item: PrimaryKey,
    query?: Query
  ): Promise<Item>;

  /**
   * Verifies if a hash is outdated compared to the main item’s hash.
   */
  verifyHash(
    collection: string,
    item: PrimaryKey,
    hash: string
  ): Promise<{ outdated: boolean; mainHash: string }>;

  /**
   * Retrieves the delta saves for a version by key, collection, and optional item ID.
   */
  getVersionSaves(
    key: string,
    collection: string,
    item?: string
  ): Promise<Partial<Item>[] | null>;

  /**
   * Saves changes to a version, creating an activity and revision record with the provided delta.
   */
  save(key: PrimaryKey, data: Partial<Item>): Promise<Partial<Item>>;

  /**
   * Promotes a version’s delta to the main item, optionally applying specific fields.
   */
  promote(
    version: PrimaryKey,
    mainHash: string,
    fields?: string[]
  ): Promise<PrimaryKey>;
}
