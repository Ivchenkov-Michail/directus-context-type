import type {
  Accountability,
  Field,
  RawField,
  SchemaOverview,
} from "@directus/types";
import type { Knex } from "knex";
import type { Keyv } from "keyv";
import type { MutationOptions } from "../types";
import { Column } from "@directus/schema";

export interface FieldsServiceType {
  knex: Knex;
  accountability: Accountability | null;
  schema: SchemaOverview;
  cache: Keyv<any> | null;
  systemCache: Keyv<any>;
  schemaCache: Keyv<any>;

  /**
   * Retrieves column information for a specific collection or field.
   */
  columnInfo(collection?: string): Promise<Column[]>;
  columnInfo(collection: string, field: string): Promise<Column>;
  columnInfo(collection?: string, field?: string): Promise<Column | Column[]>;

  /**
   * Reads all fields for a given collection or all collections.
   */
  readAll(collection?: string): Promise<Field[]>;

  /**
   * Reads a single field by collection and field name.
   */
  readOne(collection: string, field: string): Promise<Record<string, any>>;

  /**
   * Creates a new field in a collection.
   */
  createField(
    collection: string,
    field: Partial<Field> & { field: string; type: string | null },
    table?: Knex.CreateTableBuilder,
    opts?: MutationOptions
  ): Promise<void>;

  /**
   * Updates a single field in a collection.
   */
  updateField(
    collection: string,
    field: RawField,
    opts?: MutationOptions
  ): Promise<string>;

  /**
   * Updates multiple fields in a collection.
   */
  updateFields(
    collection: string,
    fields: RawField[],
    opts?: MutationOptions
  ): Promise<string[]>;

  /**
   * Deletes a field from a collection.
   */
  deleteField(
    collection: string,
    field: string,
    opts?: MutationOptions
  ): Promise<void>;

  /**
   * Adds a column to a Knex table builder for a given field.
   */
  addColumnToTable(
    table: Knex.CreateTableBuilder,
    collection: string,
    field: RawField | Field,
    existing?: Column | null
  ): void;
}
