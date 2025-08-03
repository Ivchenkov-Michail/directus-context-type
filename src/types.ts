import { DirectusError } from "@directus/errors";
import { Table } from "@directus/schema";
import { BaseCollectionMeta } from "@directus/system-data";
import type { ResizeOptions, Sharp } from "sharp";
import {
  Accountability,
  EventContext,
  Item,
  PermissionsAction,
  PrimaryKey,
  Query,
  RawField,
  SchemaOverview,
} from "@directus/types";
import { Knex } from "knex";
import { DocumentNode } from "graphql";

export type QueryOptions = {
  stripNonRequested?: boolean;
  permissionsAction?: PermissionsAction;
  emitEvents?: boolean;
};

export interface AbstractService {
  knex: Knex;
  accountability: Accountability | null | undefined;
  nested: string[];

  createOne(data: Partial<Item>): Promise<PrimaryKey>;
  createMany(data: Partial<Item>[]): Promise<PrimaryKey[]>;

  readOne(key: PrimaryKey, query?: Query): Promise<Item>;
  readMany(keys: PrimaryKey[], query?: Query): Promise<Item[]>;
  readByQuery(query: Query): Promise<Item[]>;

  updateOne(key: PrimaryKey, data: Partial<Item>): Promise<PrimaryKey>;
  updateMany(keys: PrimaryKey[], data: Partial<Item>): Promise<PrimaryKey[]>;

  deleteOne(key: PrimaryKey): Promise<PrimaryKey>;
  deleteMany(keys: PrimaryKey[]): Promise<PrimaryKey[]>;
}

export type AbstractServiceOptions = {
  knex?: Knex | undefined;
  accountability?: Accountability | null | undefined;
  schema: SchemaOverview;
  nested?: string[];
};

export type ActionEventParams = {
  event: string | string[];
  meta: Record<string, any>;
  context: EventContext;
};

export type MutationTracker = {
  trackMutations: (count: number) => void;
  getCount: () => number;
};

export enum UserIntegrityCheckFlag {
  None = 0,
  /** Check if the number of remaining admin users is greater than 0 */
  RemainingAdmins = 1 << 0,
  /** Check if the number of users is within the limits */
  UserLimits = 1 << 1,
  All = ~(~0 << 2),
}

export type MutationOptions = {
  /**
   * Callback function that's fired whenever a revision is made in the mutation
   */
  onRevisionCreate?: ((pk: PrimaryKey) => void) | undefined;

  /**
   * Flag to disable the auto purging of the cache. Is ignored when CACHE_AUTO_PURGE isn't enabled.
   */
  autoPurgeCache?: false | undefined;

  /**
   * Flag to disable the auto purging of the system cache.
   */
  autoPurgeSystemCache?: false | undefined;

  /**
   * Allow disabling the emitting of hooks. Useful if a custom hook is fired (like files.upload)
   */
  emitEvents?: boolean | undefined;

  /**
   * To bypass the emitting of action events if emitEvents is enabled
   * Can be used to queue up the nested events from item service's create, update and delete
   */
  bypassEmitAction?: ((params: ActionEventParams) => void) | undefined;

  /**
   * To bypass limits so that functions would work as intended
   */
  bypassLimits?: boolean | undefined;

  /**
   * To keep track of mutation limits
   */
  mutationTracker?: MutationTracker | undefined;

  /*
   * The validation error to throw right before the mutation takes place
   */
  preMutationError?: DirectusError | undefined;

  bypassAutoIncrementSequenceReset?: boolean;

  /**
   * Indicate that the top level mutation needs to perform a user integrity check before commiting the transaction
   * This is a combination of flags
   * @see UserIntegrityCheckFlag
   */
  userIntegrityCheckFlags?: UserIntegrityCheckFlag;

  /**
   * Callback function that is called whenever a mutation requires a user integrity check to be made
   */
  onRequireUserIntegrityCheck?:
    | ((flags: UserIntegrityCheckFlag) => void)
    | undefined;
};

export type RawCollection = {
  collection: string;
  fields?: RawField[];
  schema?: Partial<Table> | null;
  meta?: Partial<BaseCollectionMeta> | null;
};

export type LoginResult = {
  accessToken: string;
  refreshToken: string;
  expires: number;
  id?: string;
};

// List of allowed sharp methods to expose.
//
// This is a literal, so we can use it to validate request parameters.
export const TransformationMethods /*: readonly (keyof Sharp)[]*/ = [
  // Output options
  // https://sharp.pixelplumbing.com/api-output
  "toFormat",
  "jpeg",
  "png",
  "tiff",
  "webp",
  "avif",

  // Resizing
  // https://sharp.pixelplumbing.com/api-resize
  "resize",
  "extend",
  "extract",
  "trim",

  // Image operations
  // https://sharp.pixelplumbing.com/api-operation
  "rotate",
  "flip",
  "flop",
  "sharpen",
  "median",
  "blur",
  "flatten",
  "gamma",
  "negate",
  "normalise",
  "normalize",
  "clahe",
  "convolve",
  "threshold",
  "linear",
  "recomb",
  "modulate",

  // Color manipulation
  // https://sharp.pixelplumbing.com/api-colour
  "tint",
  "greyscale",
  "grayscale",
  "toColorspace",
  "toColourspace",

  // Channel manipulation
  // https://sharp.pixelplumbing.com/api-channel
  "removeAlpha",
  "ensureAlpha",
  "extractChannel",
  "bandbool",
] as const;

// Helper types
type AllowedSharpMethods = Pick<Sharp, (typeof TransformationMethods)[number]>;

export type TransformationMap = {
  [M in keyof AllowedSharpMethods]: readonly [
    M,
    ...Parameters<AllowedSharpMethods[M]>
  ];
};

export type Transformation = TransformationMap[keyof TransformationMap];

export type TransformationResize = Pick<
  ResizeOptions,
  "width" | "height" | "fit" | "withoutEnlargement"
>;

export type TransformationFormat =
  | "jpg"
  | "jpeg"
  | "png"
  | "webp"
  | "tiff"
  | "avif";

export type TransformationParams = {
  key?: string;
  transforms?: Transformation[];
  format?: TransformationFormat | "auto";
  quality?: number;
  focal_point_x?: number;
  focal_point_y?: number;
} & TransformationResize;

export type TransformationSet = {
  transformationParams: TransformationParams;
  acceptFormat?: TransformationFormat | undefined;
};

export interface ExtensionManagerOptions {
  schedule: boolean;
  watch: boolean;
}

export interface GraphQLParams {
  query: string | null;
  variables: { readonly [name: string]: unknown } | null;
  operationName: string | null;
  document: DocumentNode;
  contextValue: {
    req?: Request;
    res?: Response;
  };
}
export type GQLScope = "items" | "system";

export type Webhook = {
  id: number;
  name: string;
  method: "GET" | "POST";
  url: string;
  status: "active" | "inactive";
  data: boolean;
  actions: string[];
  collections: string[];
  headers: WebhookHeader[];
};

export type WebhookHeader = { header: string; value: string };
