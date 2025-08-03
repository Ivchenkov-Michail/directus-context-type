import type { Comment, PrimaryKey } from "@directus/types";
import type { MutationOptions } from "../types";
import type { ItemsServiceType } from "./items";

import type { UsersServiceType } from "./users";
import { NotificationsServiceType } from "./notifications";

export interface CommentsServiceType extends ItemsServiceType<Comment> {
  notificationsService: NotificationsServiceType;
  usersService: UsersServiceType;

  /**
   * Creates a single comment, validates required fields, checks read permissions, and sends notifications for mentioned users.
   */
  createOne(
    data: Partial<Comment>,
    opts?: MutationOptions
  ): Promise<PrimaryKey>;

  /**
   * Updates a single comment by its primary key, ensuring the user has proper permissions.
   */
  updateOne(
    key: PrimaryKey,
    data: Partial<Comment>,
    opts?: MutationOptions
  ): Promise<PrimaryKey>;

  /**
   * Deletes a single comment by its primary key, ensuring the user has proper permissions.
   */
  deleteOne(key: PrimaryKey, opts?: MutationOptions): Promise<PrimaryKey>;
}
