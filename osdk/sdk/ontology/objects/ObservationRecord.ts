import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InequalityIndicator } from './InequalityIndicator.js';
import type { DataSource } from './DataSource.js';
import type { GeographicRegion } from './GeographicRegion.js';
import type { MeshCell } from './MeshCell.js';
import type { CharterGate } from './CharterGate.js';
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

export namespace ObservationRecord {
  export type PropertyKeys =
    | 'cellId'
    | 'confidenceScore'
    | 'createdAt'
    | 'crossRefHash'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateId'
    | 'governanceStatus'
    | 'indicatorId'
    | 'isNormalized'
    | 'observationId'
    | 'observedAt'
    | 'regionId'
    | 'sourceId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cell: $SingleLinkAccessor<MeshCell>;
    readonly gate: $SingleLinkAccessor<CharterGate>;
    readonly indicator: $SingleLinkAccessor<InequalityIndicator>;
    readonly region: $SingleLinkAccessor<GeographicRegion>;
    readonly source: $SingleLinkAccessor<DataSource>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrossRefHash'
     */
    readonly crossRefHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IndicatorId'
     */
    readonly indicatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsNormalized'
     */
    readonly isNormalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationId'
     */
    readonly observationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ObservedAt'
     */
    readonly observedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionId'
     */
    readonly regionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceId'
     */
    readonly sourceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ObservationRecord, ObservationRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ObservationRecord.Props = keyof ObservationRecord.Props,
  > = $Osdk.Instance<ObservationRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ObservationRecord.Props = keyof ObservationRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ObservationRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ObservationRecord';
  primaryKeyApiName: 'observationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ObservationRecord.ObjectSet;
    props: ObservationRecord.Props;
    linksType: ObservationRecord.Links;
    strictProps: ObservationRecord.StrictProps;
    requiredProps: 'observationId';
    apiName: 'ObservationRecord';
    description: 'A single observation linking an inequality indicator to a geographic region and data source at a point in time.';
    displayName: 'Observation Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      cell: $ObjectMetadata.Link<MeshCell, false>;
      gate: $ObjectMetadata.Link<CharterGate, false>;
      indicator: $ObjectMetadata.Link<InequalityIndicator, false>;
      region: $ObjectMetadata.Link<GeographicRegion, false>;
      source: $ObjectMetadata.Link<DataSource, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'observationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrossRefHash'
       */
      crossRefHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IndicatorId'
       */
      indicatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsNormalized'
       */
      isNormalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationId'
       */
      observationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedAt'
       */
      observedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionId'
       */
      regionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceId'
       */
      sourceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ObservationRecord';
    status: 'ACTIVE';
    titleProperty: 'observationId';
    type: 'object';
    visibility: undefined;
  };
}

export const ObservationRecord = {
  type: 'object',
  apiName: 'ObservationRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'observationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ObservationRecord',
  },
} satisfies ObservationRecord & { internalDoNotUseMetadata: { rid: string } } as ObservationRecord;
