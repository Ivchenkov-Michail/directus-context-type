import type { Accountability, SchemaOverview } from "@directus/types";
import type { Knex } from "knex";
import { LoginResult } from "../types";

export interface AuthenticationServiceType {
  knex: Knex;
  accountability: Accountability | null;
  schema: SchemaOverview;

  /**
   * Authenticates a user with the given provider and payload, optionally with OTP or session support.
   */
  login(
    payload: Record<string, any>,
    options?: Partial<{
      otp: string;
      session: boolean;
    }>
  ): Promise<LoginResult>;
  login(
    providerName: string,
    payload: Record<string, any>,
    options?: Partial<{
      otp: string;
      session: boolean;
    }>
  ): Promise<LoginResult>;

  /**
   * Refreshes an authentication session using a refresh token.
   */
  refresh(
    refreshToken: string,
    options?: Partial<{ session: boolean }>
  ): Promise<LoginResult>;

  /**
   * Logs out a user by invalidating the given refresh token.
   */
  logout(refreshToken: string): Promise<void>;

  /**
   * Verifies a user's password for the given user ID.
   */
  verifyPassword(userID: string, password: string): Promise<void>;
}
