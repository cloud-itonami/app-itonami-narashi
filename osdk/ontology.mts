import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInequalityIndicator = defineObject({
  apiName: "InequalityIndicator",
  displayName: "Inequality Indicator",
  pluralDisplayName: "Inequality Indicators",
  description: "A canonical inequality metric definition (Gini coefficient, poverty headcount ratio, income share by decile, SDG 10 shared-prosperity-premium) normalized to one concept set across",
  primaryKeyPropertyApiName: "indicatorId",
  titlePropertyApiName: "indicatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    indicatorId: str(),
    indicatorName: str(),
    sourceRegistry: str(),
    normalizationDigest: str(),
    isContentAddressed: bool(),
    lastNormalizedAt: ts(),
    observationId: str(),
    dataSourceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationRecord = defineObject({
  apiName: "ObservationRecord",
  displayName: "Observation Record",
  pluralDisplayName: "Observation Records",
  description: "A single inequality observation registered by narashi, linking an indicator to a geographic region and mesh cell at a given point in time.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    observedValue: dbl(),
    observationDate: ts(),
    sourcePublication: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeographicRegion = defineObject({
  apiName: "GeographicRegion",
  displayName: "Geographic Region",
  pluralDisplayName: "Geographic Regions",
  description: "A geographic or jurisdictional region used to scope inequality observations, aligned with mesh cell placement.",
  primaryKeyPropertyApiName: "regionId",
  titlePropertyApiName: "regionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regionId: str(),
    regionName: str(),
    isoCode: str(),
    meshCellCount: int(),
    isActive: bool(),
    registeredAt: ts(),
    observationId: str(),
    meshCellId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshCell = defineObject({
  apiName: "MeshCell",
  displayName: "Mesh Cell",
  pluralDisplayName: "Mesh Cells",
  description: "A Kotoba Mesh deployment cell that hosts observation processing for a geographic sub-region, deployed via the deployMeshCell action.",
  primaryKeyPropertyApiName: "meshCellId",
  titlePropertyApiName: "meshCellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    meshCellId: str(),
    cellName: str(),
    deploymentStatus: str(),
    scale: int(),
    isDeployed: bool(),
    deployedAt: ts(),
    charterGateId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataSource = defineObject({
  apiName: "DataSource",
  displayName: "Data Source",
  pluralDisplayName: "Data Sources",
  description: "An upstream data source (World Bank, UN Statistics Division, Our World in Data, or kanae fiscal-flow datoms) that narashi reads for inequality observations.",
  primaryKeyPropertyApiName: "dataSourceId",
  titlePropertyApiName: "dataSourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dataSourceId: str(),
    sourceName: str(),
    sourceUrl: str(),
    syncFrequency: str(),
    isKanaeSibling: bool(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterGate = defineObject({
  apiName: "CharterGate",
  displayName: "Charter Gate",
  pluralDisplayName: "Charter Gates",
  description: "A governance gate that must be satisfied before observations or mesh deployments are admitted into the narashi ontology, enforcing ADR-2607101800 and Tier-B actor constraints.",
  primaryKeyPropertyApiName: "charterGateId",
  titlePropertyApiName: "charterGateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    charterGateId: str(),
    gateName: str(),
    adrReference: str(),
    isRequired: bool(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkObservationOfIndicator = defineLink({
  apiName: "observationOfIndicator",
  one: {
    object: objObservationRecord,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInequalityIndicator,
    metadata: {
      apiName: "indicator",
      displayName: "indicator",
      pluralDisplayName: "indicator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkObservationInRegion = defineLink({
  apiName: "observationInRegion",
  one: {
    object: objObservationRecord,
    metadata: {
      apiName: "observationsViaObservationInRegion",
      displayName: "observationsViaObservationInRegion",
      pluralDisplayName: "observationsViaObservationInRegion",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeographicRegion,
    metadata: {
      apiName: "region",
      displayName: "region",
      pluralDisplayName: "region",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkMeshCellCoversRegion = defineLink({
  apiName: "meshCellCoversRegion",
  one: {
    object: objMeshCell,
    metadata: {
      apiName: "coveredRegions",
      displayName: "coveredRegions",
      pluralDisplayName: "coveredRegions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeographicRegion,
    metadata: {
      apiName: "coveringCell",
      displayName: "coveringCell",
      pluralDisplayName: "coveringCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "meshCellId",
});

export const linkDataSourceFeedsIndicator = defineLink({
  apiName: "dataSourceFeedsIndicator",
  one: {
    object: objDataSource,
    metadata: {
      apiName: "fedIndicators",
      displayName: "fedIndicators",
      pluralDisplayName: "fedIndicators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInequalityIndicator,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dataSourceId",
});

export const linkCharterGateGatesMeshCell = defineLink({
  apiName: "charterGateGatesMeshCell",
  one: {
    object: objCharterGate,
    metadata: {
      apiName: "gatedMeshCells",
      displayName: "gatedMeshCells",
      pluralDisplayName: "gatedMeshCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshCell,
    metadata: {
      apiName: "gatingCharter",
      displayName: "gatingCharter",
      pluralDisplayName: "gatingCharter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "charterGateId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "narashiInequalityObservationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "narashiInequalityObservationGovernedRecords",
      displayName: "narashiInequalityObservationGovernedRecords",
      pluralDisplayName: "narashiInequalityObservationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInequalityIndicator,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "narashiInequalityObservationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "narashiInequalityObservationDomainItems",
      displayName: "narashiInequalityObservationDomainItems",
      pluralDisplayName: "narashiInequalityObservationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInequalityIndicator,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterInequalityIndicator = defineCreateObjectAction({
  objectType: objInequalityIndicator,
  apiName: "register-inequality-indicator",
  displayName: "Register Inequality Indicator",
  description: "Registers a new canonical inequality indicator definition as a content-addressed Kotoba Datom, normalizing across source registries.",
  status: "active",
  parameterConfiguration: {
    indicatorId: reqStr(),
    indicatorName: reqStr(),
    sourceRegistry: reqStr(),
    normalizationDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateObservation = defineCreateObjectAction({
  objectType: objObservationRecord,
  apiName: "validate-observation",
  displayName: "Validate Observation",
  description: "Runs cross-reference validation on an observation record, computing the validation digest and setting the isVerified flag.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    observedValue: reqDbl(),
    observationDate: reqTs(),
    sourcePublication: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployMeshCell = defineCreateObjectAction({
  objectType: objMeshCell,
  apiName: "deploy-mesh-cell",
  displayName: "Deploy Mesh Cell",
  description: "Deploys a Kotoba Mesh cell for a geographic sub-region, requiring charter gate satisfaction and edge-tier placement.",
  status: "active",
  parameterConfiguration: {
    meshCellId: reqStr(),
    cellName: reqStr(),
    deploymentStatus: reqStr(),
    scale: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncDataSource = defineCreateObjectAction({
  objectType: objDataSource,
  apiName: "sync-data-source",
  displayName: "Sync Data Source",
  description: "Triggers a synchronization pass against the upstream data source, updating lastSyncedAt and ingesting new observations.",
  status: "active",
  parameterConfiguration: {
    dataSourceId: reqStr(),
    sourceName: reqStr(),
    sourceUrl: reqStr(),
    syncFrequency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateCharterGate = defineCreateObjectAction({
  objectType: objCharterGate,
  apiName: "deactivate-charter-gate",
  displayName: "Deactivate Charter Gate",
  description: "Deactivates a charter gate, blocking new mesh cell deployments and observation admissions that depend on it.",
  status: "active",
  parameterConfiguration: {
    charterGateId: reqStr(),
    gateName: reqStr(),
    adrReference: reqStr(),
    isRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCrossReferenceKanae = defineCreateObjectAction({
  objectType: objObservationRecord,
  apiName: "cross-reference-kanae",
  displayName: "Cross-Reference Kanae",
  description: "Juxtaposes an inequality observation against kanae fiscal-flow datoms read-only, without establishing causal explanation.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    observedValue: reqDbl(),
    observationDate: reqTs(),
    sourcePublication: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
