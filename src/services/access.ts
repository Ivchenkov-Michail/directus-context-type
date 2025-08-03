import type { Item, PrimaryKey } from "@directus/types";
import type { AbstractServiceOptions, MutationOptions } from "../types";
import type { ItemsServiceType } from "./items";

export interface AccessServiceType extends ItemsServiceType {
  /**
   * Creates a single access policy attachment, updates user integrity check flags, and clears caches.
   */
  createOne(data: Partial<Item>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Updates multiple access policy attachments by their primary keys, updates user integrity check flags, and clears caches.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Deletes multiple access policy attachments by their primary keys, updates user integrity check flags, and clears caches.
   */
  deleteMany(keys: PrimaryKey[], opts?: MutationOptions): Promise<PrimaryKey[]>;
}
