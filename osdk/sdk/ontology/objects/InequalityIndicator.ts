import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ObservationRecord } from './ObservationRecord.js';
import type { DataSource } from './DataSource.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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

export namespace InequalityIndicator {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'dataSourceId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'indicatorId'
    | 'indicatorName'
    | 'isContentAddressed'
    | 'lastNormalizedAt'
    | 'normalizationDigest'
    | 'observationId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourceRegistry'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly indicator: $SingleLinkAccessor<ObservationRecord>;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly source: $SingleLinkAccessor<DataSource>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DataSourceId'
     */
    readonly dataSourceId: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IndicatorId'
     */
    readonly indicatorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IndicatorName'
     */
    readonly indicatorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsContentAddressed'
     */
    readonly isContentAddressed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastNormalizedAt'
     */
    readonly lastNormalizedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NormalizationDigest'
     */
    readonly normalizationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationId'
     */
    readonly observationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceRegistry'
     */
    readonly sourceRegistry: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<InequalityIndicator, InequalityIndicator.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InequalityIndicator.Props = keyof InequalityIndicator.Props,
  > = $Osdk.Instance<InequalityIndicator, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InequalityIndicator.Props = keyof InequalityIndicator.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InequalityIndicator extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InequalityIndicator';
  primaryKeyApiName: 'indicatorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InequalityIndicator.ObjectSet;
    props: InequalityIndicator.Props;
    linksType: InequalityIndicator.Links;
    strictProps: InequalityIndicator.StrictProps;
    requiredProps: 'indicatorId';
    apiName: 'InequalityIndicator';
    description: 'A canonical inequality metric definition (Gini coefficient, poverty headcount ratio, income share by decile, SDG 10 shared-prosperity-premium) normalized to one concept set across';
    displayName: 'Inequality Indicator';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      indicator: $ObjectMetadata.Link<ObservationRecord, false>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      source: $ObjectMetadata.Link<DataSource, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'indicatorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DataSourceId'
       */
      dataSourceId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IndicatorId'
       */
      indicatorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IndicatorName'
       */
      indicatorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsContentAddressed'
       */
      isContentAddressed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastNormalizedAt'
       */
      lastNormalizedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NormalizationDigest'
       */
      normalizationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationId'
       */
      observationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceRegistry'
       */
      sourceRegistry: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.InequalityIndicator';
    status: 'ACTIVE';
    titleProperty: 'indicatorId';
    type: 'object';
    visibility: undefined;
  };
}

export const InequalityIndicator = {
  type: 'object',
  apiName: 'InequalityIndicator',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'indicatorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InequalityIndicator',
  },
} satisfies InequalityIndicator & { internalDoNotUseMetadata: { rid: string } } as InequalityIndicator;
