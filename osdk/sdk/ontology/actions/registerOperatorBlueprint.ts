import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOperatorBlueprint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incorporationDate: {
      displayName: 'IncorporationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    operatorCode: {
      displayName: 'OperatorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sociedadAnonimaId: {
      displayName: 'SociedadAnonimaId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new operator blueprint entity for market-entry compliance tracking in Panama.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incorporationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly operatorCode: ActionParam.PrimitiveType<'string'>;

    readonly sociedadAnonimaId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new operator blueprint entity for market-entry compliance tracking in Panama.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOperatorBlueprint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOperatorBlueprint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new operator blueprint entity for market-entry compliance tracking in Panama.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} incorporationDate
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} operatorCode
 * @param {ActionParam.PrimitiveType<"string">} [sociedadAnonimaId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOperatorBlueprint extends ActionDefinition<registerOperatorBlueprint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOperatorBlueprint';
    description: 'Register a new operator blueprint entity for market-entry compliance tracking in Panama.';
    displayName: 'Register Operator Blueprint';
    modifiedEntities: {
      OperatorBlueprint: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOperatorBlueprint.ParamsDefinition;
    rid: 'ri.action.register-operator-blueprint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-operator-blueprint';

    signatures: registerOperatorBlueprint.Signatures;
  };
  apiName: 'registerOperatorBlueprint';
  type: 'action';
  unsanitizedApiName: 'register-operator-blueprint';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOperatorBlueprint: registerOperatorBlueprint = {
  apiName: 'registerOperatorBlueprint',
  type: 'action',
  unsanitizedApiName: 'register-operator-blueprint',
  osdkMetadata: $osdkMetadata,
};
