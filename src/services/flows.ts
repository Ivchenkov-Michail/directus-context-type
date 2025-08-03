import type { FlowRaw, Item, PrimaryKey } from "@directus/types";
import type { MutationOptions } from "../types";
import type { ItemsServiceType } from "./items";

export interface FlowsServiceType extends ItemsServiceType<FlowRaw> {
  /**
   * Creates a single flow and reloads the flow manager.
   */
  createOne(data: Partial<Item>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Updates multiple flows by their primary keys and reloads the flow manager.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Deletes multiple flows by their primary keys, clears related operations' resolve/reject fields, and reloads the flow manager.
   */
  deleteMany(keys: PrimaryKey[], opts?: MutationOptions): Promise<PrimaryKey[]>;
}
