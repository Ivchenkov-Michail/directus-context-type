import type { Accountability, File, SchemaOverview } from "@directus/types";
import type { Knex } from "knex";
import type { Readable } from "node:stream";
import type { TransformationSet } from "../types";
import type { Stat } from "@directus/storage";
import type { FilesServiceType } from "./files";

export interface AssetsServiceType {
  knex: Knex;
  accountability: Accountability | null;
  schema: SchemaOverview;
  filesService: FilesServiceType;

  /**
   * Retrieves an asset by its ID, applying optional transformations and range, with support for deferred streaming.
   */
  getAsset(
    id: string,
    transformation?: TransformationSet,
    range?: Range,
    deferStream?: false
  ): Promise<{ stream: Readable; file: File; stat: Stat }>;

  /**
   * Retrieves an asset by its ID, applying optional transformations and range, with deferred streaming.
   */
  getAsset(
    id: string,
    transformation?: TransformationSet,
    range?: Range,
    deferStream?: true
  ): Promise<{ stream: () => Promise<Readable>; file: File; stat: Stat }>;

  /**
   * Retrieves an asset by its ID, applying optional transformations and range, with optional deferred streaming.
   */
  getAsset(
    id: string,
    transformation?: TransformationSet,
    range?: Range,
    deferStream?: boolean
  ): Promise<{
    stream: (() => Promise<Readable>) | Readable;
    file: File;
    stat: Stat;
  }>;
}
