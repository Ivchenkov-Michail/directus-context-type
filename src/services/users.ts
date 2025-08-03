import type {
  Accountability,
  Item,
  PrimaryKey,
  RegisterUserInput,
  SchemaOverview,
} from "@directus/types";
import type { Knex } from "knex";
import type { Keyv } from "keyv";
import { MutationOptions } from "../types";
import { ItemsServiceType } from "./items";

export interface UsersServiceType extends ItemsServiceType {
  collection: string;
  knex: Knex;
  accountability: Accountability | null;
  schema: SchemaOverview;
  cache: Keyv<any> | null;

  /**
   * Creates a single new user.
   */
  createOne(data: Partial<Item>, opts?: MutationOptions): Promise<PrimaryKey>;

  /**
   * Creates multiple new users.
   */
  createMany(
    data: Partial<Item>[],
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Updates multiple users by primary keys with the same changes.
   */
  updateMany(
    keys: PrimaryKey[],
    data: Partial<Item>,
    opts?: MutationOptions
  ): Promise<PrimaryKey[]>;

  /**
   * Deletes multiple users by primary keys.
   */
  deleteMany(keys: PrimaryKey[], opts?: MutationOptions): Promise<PrimaryKey[]>;

  /**
   * Invites one or more users by email to join with a specific role.
   */
  inviteUser(
    email: string | string[],
    role: string,
    url: string | null,
    subject?: string | null
  ): Promise<void>;

  /**
   * Accepts a user invitation using a token and sets a password.
   */
  acceptInvite(token: string, password: string): Promise<void>;

  /**
   * Registers a new user with provided details.
   */
  registerUser(input: RegisterUserInput): Promise<void>;

  /**
   * Verifies a user registration using a token.
   */
  verifyRegistration(token: string): Promise<string>;

  /**
   * Requests a password reset for a user by email.
   */
  requestPasswordReset(
    email: string,
    url: string | null,
    subject?: string | null
  ): Promise<void>;

  /**
   * Resets a user's password using a token.
   */
  resetPassword(token: string, password: string): Promise<void>;
}
