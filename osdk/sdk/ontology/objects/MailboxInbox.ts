import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RelayKey } from './RelayKey.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MailboxInbox {
  export type PropertyKeys = 'inboxId' | 'revision' | 'status';

  export interface Links {
    readonly relayKeys: RelayKey.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'InboxId'
     */
    readonly inboxId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Revision'
     */
    readonly revision: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MailboxInbox, MailboxInbox.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MailboxInbox.Props = keyof MailboxInbox.Props,
  > = $Osdk.Instance<MailboxInbox, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MailboxInbox.Props = keyof MailboxInbox.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MailboxInbox extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MailboxInbox';
  primaryKeyApiName: 'inboxId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MailboxInbox.ObjectSet;
    props: MailboxInbox.Props;
    linksType: MailboxInbox.Links;
    strictProps: MailboxInbox.StrictProps;
    requiredProps: 'inboxId';
    apiName: 'MailboxInbox';
    description: undefined;
    displayName: 'Mailbox Inbox';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      relayKeys: $ObjectMetadata.Link<RelayKey, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'inboxId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'InboxId'
       */
      inboxId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Revision'
       */
      revision: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MailboxInbox';
    status: 'ACTIVE';
    titleProperty: 'inboxId';
    type: 'object';
    visibility: undefined;
  };
}

export const MailboxInbox = {
  type: 'object',
  apiName: 'MailboxInbox',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'inboxId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MailboxInbox',
  },
} satisfies MailboxInbox & { internalDoNotUseMetadata: { rid: string } } as MailboxInbox;
