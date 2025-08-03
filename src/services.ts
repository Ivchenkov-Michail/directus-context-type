import { Item } from "@directus/types";
import { CollectionsServiceType } from "./services/colections";
import { FieldsServiceType } from "./services/fields";
import { FilesServiceType } from "./services/files";
import { ItemsServiceType } from "./services/items";
import { AbstractServiceOptions, GQLScope } from "./types";
import { UsersServiceType } from "./services/users";
import { AuthenticationServiceType } from "./services/auth";
import { FlowsServiceType } from "./services/flows";
import { RevisionsServiceType } from "./services/revisions";
import { AccessServiceType } from "./services/access";
import { PoliciesServiceType } from "./services/policies";
import { RolesServiceType } from "./services/roles";
import { MetaServiceType } from "./services/meta";
import { AssetsServiceType } from "./services/assets";
import { MailServiceType } from "./services/mail";
import { NotificationsServiceType } from "./services/notifications";
import { CommentsServiceType } from "./services/comments";
import { ExtensionsServiceType } from "./services/extansions";
import { GraphQLServiceType } from "./services/graphql";
import { OperationsServiceType } from "./services/operations";
import { RelationsServiceType } from "./services/relations";
import { SharesServiceType } from "./services/shares";
import { TranslationsServiceType } from "./services/translations";
import { TFAServiceType } from "./services/TFA";
import { VersionsServiceType } from "./services/versions";
import { WebhooksServiceType } from "./services/webhooks";
import { PermissionsServiceType } from "./services/permissions";

export interface Services {
  services: {
    ItemsService: new <T extends Item>(
      collection: string,
      options: AbstractServiceOptions
    ) => ItemsServiceType<T>;

    UsersService: new (options: AbstractServiceOptions) => UsersServiceType;

    ColectionsService: new (
      options: AbstractServiceOptions
    ) => CollectionsServiceType;

    FilesService: new (options: AbstractServiceOptions) => FilesServiceType;

    FieldsService: new (options: AbstractServiceOptions) => FieldsServiceType;

    AuthenticationService: new (
      options: AbstractServiceOptions
    ) => AuthenticationServiceType;

    FlowsService: new (options: AbstractServiceOptions) => FlowsServiceType;

    RevisionsService: new (
      options: AbstractServiceOptions
    ) => RevisionsServiceType;

    AccessService: new (options: AbstractServiceOptions) => AccessServiceType;

    PoliciesService: new (
      options: AbstractServiceOptions
    ) => PoliciesServiceType;

    RolesService: new (options: AbstractServiceOptions) => RolesServiceType;

    MetaService: new (options: AbstractServiceOptions) => MetaServiceType;

    AssetsService: new (options: AbstractServiceOptions) => AssetsServiceType;

    MailService: new (options: AbstractServiceOptions) => MailServiceType;

    NotificationsService: new (
      options: AbstractServiceOptions
    ) => NotificationsServiceType;

    CommentsService: new (
      options: AbstractServiceOptions
    ) => CommentsServiceType;

    ExtensionsService: new (
      options: AbstractServiceOptions
    ) => ExtensionsServiceType;

    GraphqlService: new (
      options: AbstractServiceOptions & { scope: GQLScope }
    ) => GraphQLServiceType;

    OperationsService: new (
      options: AbstractServiceOptions
    ) => OperationsServiceType;

    RelationsService: new (
      options: AbstractServiceOptions
    ) => RelationsServiceType;

    SharesService: new (options: AbstractServiceOptions) => SharesServiceType;

    TranslationsService: new (
      options: AbstractServiceOptions
    ) => TranslationsServiceType;

    TFAService: new (options: AbstractServiceOptions) => TFAServiceType;

    VersionsService: new (
      options: AbstractServiceOptions
    ) => VersionsServiceType;

    WebhooksService: new (
      options: AbstractServiceOptions
    ) => WebhooksServiceType;

    PermissionsService: new (
      options: AbstractServiceOptions
    ) => PermissionsServiceType;
  };
}
