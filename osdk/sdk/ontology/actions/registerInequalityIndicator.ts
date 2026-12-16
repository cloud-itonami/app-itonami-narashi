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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataSourceId: {
      displayName: 'DataSourceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isContentAddressed: {
      displayName: 'IsContentAddressed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastNormalizedAt: {
      displayName: 'LastNormalizedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    normalizationDigest: {
      displayName: 'NormalizationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceRegistry: {
      displayName: 'SourceRegistry';
      multiplicity: false;
      nullable: false;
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
   * Registers a new canonical inequality indicator definition as a content-addressed Kotoba Datom, normalizing across source registries.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataSourceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indicatorId: ActionParam.PrimitiveType<'string'>;

    readonly indicatorName: ActionParam.PrimitiveType<'string'>;

    readonly isContentAddressed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastNormalizedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly normalizationDigest: ActionParam.PrimitiveType<'string'>;

    readonly observationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceRegistry: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new canonical inequality indicator definition as a content-addressed Kotoba Datom, normalizing across source registries.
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
 * Registers a new canonical inequality indicator definition as a content-addressed Kotoba Datom, normalizing across source registries.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dataSourceId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} indicatorId
 * @param {ActionParam.PrimitiveType<"string">} indicatorName
 * @param {ActionParam.PrimitiveType<"boolean">} [isContentAddressed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastNormalizedAt]
 * @param {ActionParam.PrimitiveType<"string">} normalizationDigest
 * @param {ActionParam.PrimitiveType<"string">} [observationId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceRegistry
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerInequalityIndicator extends ActionDefinition<registerInequalityIndicator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerInequalityIndicator';
    description: 'Registers a new canonical inequality indicator definition as a content-addressed Kotoba Datom, normalizing across source registries.';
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
