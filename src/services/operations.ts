import type { Item, PrimaryKey, OperationRaw } from "@directus/types";
import type { MutationOptions } from "../types";
import type { ItemsServiceType } from "./items";

export interface OperationsServiceType extends ItemsServiceType<OperationRaw> {
  /**
   * Creates a single operation and reloads the flow manager.
   */
  createOne(data: Partial<Item>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Updates multiple operations by their primary keys and reloads the flow manager.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Deletes multiple operations by their primary keys and reloads the flow manager.
   */
  deleteMany(keys: PrimaryKey[], opts?: MutationOptions): Promise<PrimaryKey[]>;
}
