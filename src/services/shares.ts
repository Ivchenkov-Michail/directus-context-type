import type { Item, PrimaryKey } from "@directus/types";
import type { MutationOptions, LoginResult } from "../types";
import type { ItemsServiceType } from "./items";

export interface SharesServiceType extends ItemsServiceType {
  /**
   * Creates a single share, validating access permissions for the specified collection and item.
   */
  createOne(data: Partial<Item>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Updates multiple shares by their primary keys, clearing permissions cache.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Deletes multiple shares by their primary keys, clearing permissions cache.
   */
  deleteMany(keys: PrimaryKey[], opts?: MutationOptions): Promise<PrimaryKey[]>;

  /**
   * Authenticates a share with the provided payload, optionally creating a session.
   */
  login(
    payload: Record<string, any>,
    options?: Partial<{ session: boolean }>
  ): Promise<Omit<LoginResult, "id">>;

  /**
   * Sends an invitation email for a share to the specified email addresses.
   */
  invite(payload: { emails: string[]; share: PrimaryKey }): Promise<void>;
}
