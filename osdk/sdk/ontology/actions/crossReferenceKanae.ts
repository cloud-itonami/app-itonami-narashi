import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace crossReferenceKanae {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crossRefHash: {
      displayName: 'CrossRefHash';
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
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: true;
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
      nullable: true;
      type: 'string';
    };
    isNormalized: {
      displayName: 'IsNormalized';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    regionId: {
      displayName: 'RegionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceId: {
      displayName: 'SourceId';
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
   * Juxtaposes an observation with kanae fiscal-flow datoms for contextual alignment (read-only, never explanatory).
   */
  export interface Params {
    readonly cellId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crossRefHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indicatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isNormalized: ActionParam.PrimitiveType<'boolean'>;

    readonly observationId: ActionParam.PrimitiveType<'string'>;

    readonly observedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly regionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Juxtaposes an observation with kanae fiscal-flow datoms for contextual alignment (read-only, never explanatory).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: crossReferenceKanae.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<crossReferenceKanae.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Juxtaposes an observation with kanae fiscal-flow datoms for contextual alignment (read-only, never explanatory).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cellId]
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [crossRefHash]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gateId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [indicatorId]
 * @param {ActionParam.PrimitiveType<"boolean">} isNormalized
 * @param {ActionParam.PrimitiveType<"string">} observationId
 * @param {ActionParam.PrimitiveType<"timestamp">} observedAt
 * @param {ActionParam.PrimitiveType<"string">} [regionId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface crossReferenceKanae extends ActionDefinition<crossReferenceKanae.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'crossReferenceKanae';
    description: 'Juxtaposes an observation with kanae fiscal-flow datoms for contextual alignment (read-only, never explanatory).';
    displayName: 'Cross-Reference Kanae';
    modifiedEntities: {
      ObservationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: crossReferenceKanae.ParamsDefinition;
    rid: 'ri.action.cross-reference-kanae';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cross-reference-kanae';

    signatures: crossReferenceKanae.Signatures;
  };
  apiName: 'crossReferenceKanae';
  type: 'action';
  unsanitizedApiName: 'cross-reference-kanae';
  osdkMetadata: typeof $osdkMetadata;
}

export const crossReferenceKanae: crossReferenceKanae = {
  apiName: 'crossReferenceKanae',
  type: 'action',
  unsanitizedApiName: 'cross-reference-kanae',
  osdkMetadata: $osdkMetadata,
};
