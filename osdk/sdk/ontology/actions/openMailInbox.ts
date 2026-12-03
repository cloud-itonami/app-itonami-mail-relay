import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openMailInbox {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cursor: {
      displayName: 'ページカーソル';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    inboxId: {
      displayName: '受信箱';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  export interface Params {
    readonly cursor?: ActionParam.PrimitiveType<'string'> | null;

    readonly inboxId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: openMailInbox.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openMailInbox.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cursor]
 * @param {ActionParam.PrimitiveType<"string">} inboxId
 */
export interface openMailInbox extends ActionDefinition<openMailInbox.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openMailInbox';
    description: '';
    displayName: '受信箱を開く';
    modifiedEntities: {};
    parameters: openMailInbox.ParamsDefinition;
    rid: 'ri.action.open-mail-inbox';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-mail-inbox';

    signatures: openMailInbox.Signatures;
  };
  apiName: 'openMailInbox';
  type: 'action';
  unsanitizedApiName: 'open-mail-inbox';
  osdkMetadata: typeof $osdkMetadata;
}

export const openMailInbox: openMailInbox = {
  apiName: 'openMailInbox',
  type: 'action',
  unsanitizedApiName: 'open-mail-inbox',
  osdkMetadata: $osdkMetadata,
};
