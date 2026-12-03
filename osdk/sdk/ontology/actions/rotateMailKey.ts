import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rotateMailKey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    inboxId: {
      displayName: '受信箱';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    keyGroup: {
      displayName: '鍵グループ';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  export interface Params {
    readonly inboxId: ActionParam.PrimitiveType<'string'>;

    readonly keyGroup: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: rotateMailKey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rotateMailKey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 * @param {ActionParam.PrimitiveType<"string">} inboxId
 * @param {ActionParam.PrimitiveType<"string">} keyGroup
 */
export interface rotateMailKey extends ActionDefinition<rotateMailKey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rotateMailKey';
    description: '';
    displayName: 'リレーアクセス鍵を更新する';
    modifiedEntities: {};
    parameters: rotateMailKey.ParamsDefinition;
    rid: 'ri.action.rotate-mail-key';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rotate-mail-key';

    signatures: rotateMailKey.Signatures;
  };
  apiName: 'rotateMailKey';
  type: 'action';
  unsanitizedApiName: 'rotate-mail-key';
  osdkMetadata: typeof $osdkMetadata;
}

export const rotateMailKey: rotateMailKey = {
  apiName: 'rotateMailKey',
  type: 'action',
  unsanitizedApiName: 'rotate-mail-key',
  osdkMetadata: $osdkMetadata,
};
