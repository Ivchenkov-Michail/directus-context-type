import { EndpointExtensionContext } from "@directus/extensions";
import { Services } from "./services";

export type { CollectionsServiceType } from "./services/colections";
export type { FieldsServiceType } from "./services/fields";
export type { FilesServiceType } from "./services/files";
export type { ItemsServiceType } from "./services/items";
export type { Services } from "./services";
export type { UsersServiceType } from "./services/users";
export type { AuthenticationServiceType } from "./services/auth";
export type { AccessServiceType } from "./services/access";
export type { AssetsServiceType } from "./services/assets";
export type { CommentsServiceType } from "./services/comments";
export type { ExtensionsServiceType } from "./services/extansions";
export type { FlowsServiceType } from "./services/flows";
export type { GraphQLServiceType } from "./services/graphql";
export type { MailServiceType } from "./services/mail";
export type { MetaServiceType } from "./services/meta";
export type { NotificationsServiceType } from "./services/notifications";
export type { OperationsServiceType } from "./services/operations";
export type { PermissionsServiceType } from "./services/permissions";
export type { PoliciesServiceType } from "./services/policies";
export type { RelationsServiceType } from "./services/relations";
export type { RevisionsServiceType } from "./services/revisions";
export type { RolesServiceType } from "./services/roles";
export type { SharesServiceType } from "./services/shares";
export type { TFAServiceType } from "./services/TFA";
export type { TranslationsServiceType } from "./services/translations";
export type { VersionsServiceType } from "./services/versions";
export type { WebhooksServiceType } from "./services/webhooks";

export type ModEndpointExtensionContextType = Omit<
  EndpointExtensionContext,
  "services"
> &
  Services;
