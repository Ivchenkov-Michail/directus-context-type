import type { Policy, PrimaryKey } from "@directus/types";
import type { AbstractServiceOptions, MutationOptions } from "../types";
import type { ItemsServiceType } from "./items";

export interface PoliciesServiceType extends ItemsServiceType<Policy> {
  /**
   * Creates a single policy, validates IP access, and clears permissions cache.
   */
  createOne(data: Partial<Policy>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Updates multiple policies by their primary keys, validates IP access, updates user integrity check flags, and clears caches if necessary.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Policy>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Deletes multiple policies by their primary keys, updates user integrity check flags, and clears caches.
   */
  deleteMany(keys: PrimaryKey[], opts?: MutationOptions): Promise<PrimaryKey[]>;
}
