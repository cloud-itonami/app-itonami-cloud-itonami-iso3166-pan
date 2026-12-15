import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateComplianceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkTimestamp: {
      displayName: 'CheckTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkType: {
      displayName: 'CheckType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isViolation: {
      displayName: 'IsViolation';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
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
   * Run a single compliance check against a regulatory requirement and record the result.
   */
  export interface Params {
    readonly checkTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isViolation: ActionParam.PrimitiveType<'boolean'>;

    readonly severity?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a single compliance check against a regulatory requirement and record the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateComplianceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateComplianceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a single compliance check against a regulatory requirement and record the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkTimestamp
 * @param {ActionParam.PrimitiveType<"string">} checkType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isViolation
 * @param {ActionParam.PrimitiveType<"string">} [severity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateComplianceCheck extends ActionDefinition<evaluateComplianceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateComplianceCheck';
    description: 'Run a single compliance check against a regulatory requirement and record the result.';
    displayName: 'Evaluate Compliance Check';
    modifiedEntities: {
      ComplianceCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateComplianceCheck.ParamsDefinition;
    rid: 'ri.action.evaluate-compliance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-compliance-check';

    signatures: evaluateComplianceCheck.Signatures;
  };
  apiName: 'evaluateComplianceCheck';
  type: 'action';
  unsanitizedApiName: 'evaluate-compliance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateComplianceCheck: evaluateComplianceCheck = {
  apiName: 'evaluateComplianceCheck',
  type: 'action',
  unsanitizedApiName: 'evaluate-compliance-check',
  osdkMetadata: $osdkMetadata,
};
