import type { Notification, PrimaryKey } from "@directus/types";
import type { MutationOptions } from "../types";
import type { ItemsServiceType } from "./items";

export interface NotificationsServiceType
  extends ItemsServiceType<Notification> {
  /**
   * Creates a single notification and sends an email to the recipient if applicable.
   */
  createOne(
    data: Partial<Notification>,
    opts?: MutationOptions
  ): Promise<PrimaryKey>;

  /**
   * Sends an email notification based on the provided notification data.
   */
  sendEmail(data: Partial<Notification>): Promise<void>;
}
