import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployMeshCell {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellName: {
      displayName: 'CellName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellScale: {
      displayName: 'CellScale';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    placementZone: {
      displayName: 'PlacementZone';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiredCapabilities: {
      displayName: 'RequiredCapabilities';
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
   * Deploys or activates a Kotoba mesh cell within the KSE topology.
   */
  export interface Params {
    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly cellName: ActionParam.PrimitiveType<'string'>;

    readonly cellScale: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly placementZone: ActionParam.PrimitiveType<'string'>;

    readonly requiredCapabilities?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploys or activates a Kotoba mesh cell within the KSE topology.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployMeshCell.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployMeshCell.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploys or activates a Kotoba mesh cell within the KSE topology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"string">} cellName
 * @param {ActionParam.PrimitiveType<"integer">} cellScale
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} placementZone
 * @param {ActionParam.PrimitiveType<"string">} [requiredCapabilities]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployMeshCell extends ActionDefinition<deployMeshCell.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployMeshCell';
    description: 'Deploys or activates a Kotoba mesh cell within the KSE topology.';
    displayName: 'Deploy Mesh Cell';
    modifiedEntities: {
      MeshCell: {
        created: true;
        modified: false;
      };
    };
    parameters: deployMeshCell.ParamsDefinition;
    rid: 'ri.action.deploy-mesh-cell';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-mesh-cell';

    signatures: deployMeshCell.Signatures;
  };
  apiName: 'deployMeshCell';
  type: 'action';
  unsanitizedApiName: 'deploy-mesh-cell';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployMeshCell: deployMeshCell = {
  apiName: 'deployMeshCell',
  type: 'action',
  unsanitizedApiName: 'deploy-mesh-cell',
  osdkMetadata: $osdkMetadata,
};
