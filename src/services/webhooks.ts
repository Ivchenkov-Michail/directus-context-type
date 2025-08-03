import type { PrimaryKey } from "@directus/types";
import type { MutationOptions, Webhook } from "../types";
import type { ItemsServiceType } from "./items";
import type { DirectusError } from "@directus/errors";
import { Bus } from "@directus/memory";

export interface WebhooksServiceType extends ItemsServiceType<Webhook> {
  messenger: Bus;
  errorDeprecation: DirectusError;

  /**
   * Creates a single webhook (deprecated, throws MethodNotAllowed error).
   */
  createOne(): Promise<PrimaryKey>;

  /**
   * Creates multiple webhooks (deprecated, throws MethodNotAllowed error).
   */
  createMany(): Promise<PrimaryKey[]>;

  /**
   * Updates multiple webhooks in a batch (deprecated, throws MethodNotAllowed error).
   */
  updateBatch(): Promise<PrimaryKey[]>;

  /**
   * Updates multiple webhooks by their primary keys (deprecated, throws MethodNotAllowed error).
   */
  updateMany(): Promise<PrimaryKey[]>;

  /**
   * Deletes multiple webhooks by their primary keys and publishes a reload message.
   */
  deleteMany(keys: PrimaryKey[], opts?: MutationOptions): Promise<PrimaryKey[]>;
}
