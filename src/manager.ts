// import type { Extension, ApiOutput, ExtensionSettings } from '@directus/types';
import type { Router } from "express";
import type { ExtensionManagerOptions } from "./types";
import { Extension } from "@directus/extensions";

export interface ExtensionManager {
  /**
   * Returns all loaded extensions from local, registry, and module sources.
   */
  readonly extensions: Extension[];

  /**
   * Retrieves an extension by its source and folder.
   */
  getExtension(source: string, folder: string): Extension | undefined;

  /**
   * Initializes the extension manager, loading and registering extensions.
   */
  initialize(options?: Partial<ExtensionManagerOptions>): Promise<void>;

  /**
   * Installs an external extension from a registry by version ID.
   */
  install(versionId: string): Promise<void>;

  /**
   * Uninstalls an extension by its folder.
   */
  uninstall(folder: string): Promise<void>;

  /**
   * Broadcasts a reload notification to other processes.
   */
  broadcastReloadNotification(): Promise<void>;

  /**
   * Reloads all extensions, optionally forcing a sync with the file system.
   */
  reload(options?: { forceSync: boolean }): Promise<unknown>;

  /**
   * Returns the previously generated app extensions bundle.
   */
  getAppExtensionsBundle(): string | null;

  /**
   * Returns a specific chunk of the app extensions bundle by name.
   */
  getAppExtensionChunk(name: string): string | null;

  /**
   * Returns the scoped router for custom endpoints.
   */
  getEndpointRouter(): Router;

  /**
   * Returns custom HTML head and body embeds wrapped in marker comments.
   */
  getEmbeds(): { head: string; body: string };
}
