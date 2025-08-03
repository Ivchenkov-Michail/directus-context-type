import type { Item, PrimaryKey } from "@directus/types";
import type { MutationOptions } from "../types";
import type { ItemsServiceType } from "./items";

export interface RolesServiceType extends ItemsServiceType {
  /**
   * Updates multiple roles by their primary keys, validates role nesting if the parent is updated, and clears caches if necessary.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Deletes multiple roles by their primary keys, updates related permissions, presets, and users, and clears caches.
   */
  deleteMany(keys: PrimaryKey[], opts?: MutationOptions): Promise<PrimaryKey[]>;
}
