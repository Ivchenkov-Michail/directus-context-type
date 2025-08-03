import type { Item, PrimaryKey } from "@directus/types";
import type { MutationOptions } from "../types";
import type { ItemsServiceType } from "./items";

export interface TranslationsServiceType extends ItemsServiceType {
  /**
   * Creates a single translation, ensuring no duplicate key and language combination exists.
   */
  createOne(data: Partial<Item>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Updates multiple translations, ensuring no duplicate key and language combination exists.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;
}
