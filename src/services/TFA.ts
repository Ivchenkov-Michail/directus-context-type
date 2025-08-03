import type { PrimaryKey } from "@directus/types";
import type { Knex } from "knex";
import type { ItemsServiceType } from "./items";

export interface TFAServiceType {
  knex: Knex;
  itemsService: ItemsServiceType;

  /**
   * Verifies a one-time password (OTP) for a user, using either a provided secret or the stored TFA secret.
   */
  verifyOTP(key: PrimaryKey, otp: string, secret?: string): Promise<boolean>;

  /**
   * Generates a TFA secret and QR code URL for a user to enable two-factor authentication.
   */
  generateTFA(key: PrimaryKey): Promise<Record<string, string>>;

  /**
   * Enables two-factor authentication for a user by verifying the OTP and setting the TFA secret.
   */
  enableTFA(key: PrimaryKey, otp: string, secret: string): Promise<void>;

  /**
   * Disables two-factor authentication for a user by clearing the TFA secret.
   */
  disableTFA(key: PrimaryKey): Promise<void>;
}
