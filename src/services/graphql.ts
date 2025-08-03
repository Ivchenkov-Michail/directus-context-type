import type {
  Accountability,
  Item,
  Query,
  SchemaOverview,
} from "@directus/types";
import type { GraphQLSchema, FormattedExecutionResult } from "graphql";
import type { Knex } from "knex";
import type { GQLScope, GraphQLParams } from "../types";

export interface GraphQLServiceType {
  accountability: Accountability | null;
  knex: Knex;
  schema: SchemaOverview;
  scope: GQLScope;

  /**
   * Executes a GraphQL query, validating and processing the request.
   */
  execute(params: GraphQLParams): Promise<FormattedExecutionResult>;

  /**
   * Generates the GraphQL schema for the specified scope.
   */
  getSchema(): Promise<GraphQLSchema>;

  /**
   * Generates the GraphQL schema or SDL string for the specified scope.
   */
  getSchema(type: "schema"): Promise<GraphQLSchema>;

  /**
   * Generates the GraphQL schema or SDL string for the specified scope.
   */
  getSchema(type: "sdl"): Promise<GraphQLSchema | string>;

  /**
   * Reads items or a singleton from a collection based on the provided query.
   */
  read(collection: string, query: Query): Promise<Partial<Item>>;

  /**
   * Upserts a singleton item in a collection and optionally reads it based on the query.
   */
  upsertSingleton(
    collection: string,
    body: Record<string, any> | Record<string, any>[],
    query: Query
  ): Promise<Partial<Item> | boolean>;
}
