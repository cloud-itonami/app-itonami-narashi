import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerInequalityIndicator {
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
    indicatorCategory: {
      displayName: 'IndicatorCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    indicatorId: {
      displayName: 'IndicatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    indicatorName: {
      displayName: 'IndicatorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isProvisional: {
      displayName: 'IsProvisional';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationTimestamp: {
      displayName: 'ObservationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    unit: {
      displayName: 'Unit';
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
    value: {
      displayName: 'Value';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Registers a new inequality indicator as a content-addressed Datom with normalized concept set.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indicatorCategory: ActionParam.PrimitiveType<'string'>;

    readonly indicatorId: ActionParam.PrimitiveType<'string'>;

    readonly indicatorName: ActionParam.PrimitiveType<'string'>;

    readonly isProvisional?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly unit?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly value: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new inequality indicator as a content-addressed Datom with normalized concept set.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerInequalityIndicator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerInequalityIndicator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new inequality indicator as a content-addressed Datom with normalized concept set.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} indicatorCategory
 * @param {ActionParam.PrimitiveType<"string">} indicatorId
 * @param {ActionParam.PrimitiveType<"string">} indicatorName
 * @param {ActionParam.PrimitiveType<"boolean">} [isProvisional]
 * @param {ActionParam.PrimitiveType<"timestamp">} [observationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [unit]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} value
 */
export interface registerInequalityIndicator extends ActionDefinition<registerInequalityIndicator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerInequalityIndicator';
    description: 'Registers a new inequality indicator as a content-addressed Datom with normalized concept set.';
    displayName: 'Register Inequality Indicator';
    modifiedEntities: {
      InequalityIndicator: {
        created: true;
        modified: false;
      };
    };
    parameters: registerInequalityIndicator.ParamsDefinition;
    rid: 'ri.action.register-inequality-indicator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-inequality-indicator';

    signatures: registerInequalityIndicator.Signatures;
  };
  apiName: 'registerInequalityIndicator';
  type: 'action';
  unsanitizedApiName: 'register-inequality-indicator';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerInequalityIndicator: registerInequalityIndicator = {
  apiName: 'registerInequalityIndicator',
  type: 'action',
  unsanitizedApiName: 'register-inequality-indicator',
  osdkMetadata: $osdkMetadata,
};
