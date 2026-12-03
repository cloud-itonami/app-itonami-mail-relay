import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeMailInbox {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    inboxId: {
      displayName: '受信箱';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reason: {
      displayName: '閉鎖理由';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  export interface Params {
    readonly inboxId: ActionParam.PrimitiveType<'string'>;

    readonly reason: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: closeMailInbox.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeMailInbox.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 * @param {ActionParam.PrimitiveType<"string">} inboxId
 * @param {ActionParam.PrimitiveType<"string">} reason
 */
export interface closeMailInbox extends ActionDefinition<closeMailInbox.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeMailInbox';
    description: '';
    displayName: '受信箱を閉鎖する';
    modifiedEntities: {};
    parameters: closeMailInbox.ParamsDefinition;
    rid: 'ri.action.close-mail-inbox';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-mail-inbox';

    signatures: closeMailInbox.Signatures;
  };
  apiName: 'closeMailInbox';
  type: 'action';
  unsanitizedApiName: 'close-mail-inbox';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeMailInbox: closeMailInbox = {
  apiName: 'closeMailInbox',
  type: 'action',
  unsanitizedApiName: 'close-mail-inbox',
  osdkMetadata: $osdkMetadata,
};
