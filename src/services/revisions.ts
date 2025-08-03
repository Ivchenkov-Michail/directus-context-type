import type { Item, PrimaryKey } from "@directus/types";
import type { MutationOptions } from "../types";
import type { ItemsServiceType } from "./items";

export interface RevisionsServiceType extends ItemsServiceType {
  /**
   * Reverts an item to a previous state based on the specified revision primary key.
   */
  revert(pk: PrimaryKey): Promise<void>;

  /**
   * Creates a single revision with default mutation options.
   */
  createOne(data: Partial<Item>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Creates multiple revisions with default mutation options.
   */
  createMany(
    data: Partial<Item>[],
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Updates a single revision by its primary key with default mutation options.
   */
  updateOne(
    key: PrimaryKey,
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey>;

  /**
   * Updates multiple revisions by their primary keys with default mutation options.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;
}
