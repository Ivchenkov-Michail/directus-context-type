import type {
  Accountability,
  File,
  PrimaryKey,
  Query,
  SchemaOverview,
} from "@directus/types";
import type { Knex } from "knex";
import type { Keyv } from "keyv";
import type { Readable } from "node:stream";
import type { MutationOptions, QueryOptions } from "../types";
import type { BusboyFileStream } from "@directus/types";
import { ItemsServiceType } from "./items";

export interface FilesServiceType extends ItemsServiceType<File> {
  knex: Knex;
  accountability: Accountability | null;
  schema: SchemaOverview;
  cache: Keyv<any> | null;

  /**
   * Uploads a single new file to the configured storage adapter.
   */
  uploadOne(
    stream: BusboyFileStream | Readable,
    data: Partial<File> & { storage: string },
    primaryKey?: PrimaryKey,
    opts?: MutationOptions
  ): Promise<PrimaryKey>;

  /**
   * Imports a single file from an external URL.
   */
  importOne(importURL: string, body: Partial<File>): Promise<PrimaryKey>;

  /**
   * Creates a single new file (only for associating metadata with an existing file in storage).
   */
  createOne(data: Partial<File>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Deletes multiple files by their primary keys.
   */
  deleteMany(keys: PrimaryKey[]): Promise<PrimaryKey[]>;

  /**
   * Reads files based on a query, filtering out partial uploads if resumable uploads are enabled.
   */
  readByQuery(query: Query, opts?: QueryOptions): Promise<File[]>;
}
