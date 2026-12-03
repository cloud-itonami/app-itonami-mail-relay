import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MailboxInbox } from './MailboxInbox.js';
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

export namespace RelayKey {
  export type PropertyKeys = 'generation' | 'inboxId' | 'keyGroup' | 'keyId';

  export interface Links {
    readonly mailboxInbox: $SingleLinkAccessor<MailboxInbox>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Generation'
     */
    readonly generation: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InboxId'
     */
    readonly inboxId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KeyGroup'
     */
    readonly keyGroup: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KeyId'
     */
    readonly keyId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RelayKey, RelayKey.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RelayKey.Props = keyof RelayKey.Props,
  > = $Osdk.Instance<RelayKey, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RelayKey.Props = keyof RelayKey.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RelayKey extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RelayKey';
  primaryKeyApiName: 'keyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RelayKey.ObjectSet;
    props: RelayKey.Props;
    linksType: RelayKey.Links;
    strictProps: RelayKey.StrictProps;
    requiredProps: 'keyId';
    apiName: 'RelayKey';
    description: undefined;
    displayName: 'Relay Key';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      mailboxInbox: $ObjectMetadata.Link<MailboxInbox, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'keyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Generation'
       */
      generation: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InboxId'
       */
      inboxId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KeyGroup'
       */
      keyGroup: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KeyId'
       */
      keyId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.RelayKey';
    status: 'ACTIVE';
    titleProperty: 'keyGroup';
    type: 'object';
    visibility: undefined;
  };
}

export const RelayKey = {
  type: 'object',
  apiName: 'RelayKey',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'keyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RelayKey',
  },
} satisfies RelayKey & { internalDoNotUseMetadata: { rid: string } } as RelayKey;
