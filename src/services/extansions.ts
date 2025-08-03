import type {
  Accountability,
  SchemaOverview,
  DeepPartial,
} from "@directus/types";
import type { Knex } from "knex";
import type { AbstractServiceOptions } from "../types";
import type { ItemsServiceType } from "./items";
import { ApiOutput, ExtensionSettings } from "@directus/extensions";
import { ExtensionManager } from "../manager";

export interface ExtensionsServiceType {
  knex: Knex;
  accountability: Accountability | null;
  schema: SchemaOverview;
  extensionsItemService: ItemsServiceType<ExtensionSettings>;
  extensionsManager: ExtensionManager;

  /**
   * Installs an extension by its ID and version, creating settings for the extension and its bundled entries if applicable.
   */
  install(extensionId: string, versionId: string): Promise<void>;

  /**
   * Uninstalls an extension by its ID, ensuring it was installed via the marketplace and is not a bundled sub-extension.
   */
  uninstall(id: string): Promise<void>;

  /**
   * Reinstalls an extension by its ID, ensuring it was installed via the marketplace and is not a bundled sub-extension.
   */
  reinstall(id: string): Promise<void>;

  /**
   * Retrieves all extensions, including their metadata and schema, separating regular and bundled extensions.
   */
  readAll(): Promise<ApiOutput[]>;

  /**
   * Retrieves a single extension by its ID, including its metadata and schema.
   */
  readOne(id: string): Promise<ApiOutput>;

  /**
   * Updates a single extension by its ID, synchronizing bundle status if enabled status changes, and reloads the extension manager.
   */
  updateOne(id: string, data: DeepPartial<ApiOutput>): Promise<ApiOutput>;

  /**
   * Deletes a single extension by its ID, including any bundled sub-extensions.
   */
  deleteOne(id: string): Promise<void>;
}
