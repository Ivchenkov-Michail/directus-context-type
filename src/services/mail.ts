import type { Accountability, SchemaOverview } from "@directus/types";
import type { Knex } from "knex";
import type { SendMailOptions, Transporter } from "nodemailer";

export type EmailOptions = Omit<SendMailOptions, "from"> & {
  from?: string;
  template?: {
    name: string;
    data: Record<string, any>;
  };
};

export interface MailServiceType {
  schema: SchemaOverview;
  accountability: Accountability | null;
  knex: Knex;
  mailer: Transporter;

  /**
   * Sends an email with the provided options, applying template rendering if specified.
   */
  send<T>(options: EmailOptions): Promise<T | null>;
}
