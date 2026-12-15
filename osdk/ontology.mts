import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-narashi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInequalityIndicator = defineObject({
  apiName: "InequalityIndicator",
  displayName: "Inequality Indicator",
  pluralDisplayName: "Inequality Indicators",
  description: "A normalized inequality metric (Gini coefficient, poverty headcount ratio, income share by decile, SDG 10 shared-prosperity-premium) registered as a content-addressed Datom.",
  primaryKeyPropertyApiName: "indicatorId",
  titlePropertyApiName: "indicatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    indicatorId: str(),
    indicatorName: str(),
    indicatorCategory: str(),
    value: dbl(),
    unit: str(),
    observationTimestamp: ts(),
    isProvisional: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataSource = defineObject({
  apiName: "DataSource",
  displayName: "Data Source",
  pluralDisplayName: "Data Sources",
  description: "A published data source (World Bank, UN Statistics Division, Our World in Data) from which inequality indicators are read.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceName: str(),
    sourceUrl: str(),
    sourceTier: str(),
    lastSyncedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeographicRegion = defineObject({
  apiName: "GeographicRegion",
  displayName: "Geographic Region",
  pluralDisplayName: "Geographic Regions",
  description: "A geographic or jurisdictional region for which inequality indicators are observed.",
  primaryKeyPropertyApiName: "regionId",
  titlePropertyApiName: "regionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regionId: str(),
    regionName: str(),
    isoCode: str(),
    populationEstimate: int(),
    jurisdictionLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationRecord = defineObject({
  apiName: "ObservationRecord",
  displayName: "Observation Record",
  pluralDisplayName: "Observation Records",
  description: "A single observation linking an inequality indicator to a geographic region and data source at a point in time.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    observedAt: ts(),
    confidenceScore: dbl(),
    isNormalized: bool(),
    crossRefHash: str(),
    indicatorId: str(),
    sourceId: str(),
    regionId: str(),
    cellId: str(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshCell = defineObject({
  apiName: "MeshCell",
  displayName: "Mesh Cell",
  pluralDisplayName: "Mesh Cells",
  description: "A Kotoba mesh cell that processes inequality observation data within the KSE (Knowledge State Engine) topology.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellName: str(),
    cellScale: int(),
    placementZone: str(),
    requiredCapabilities: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterGate = defineObject({
  apiName: "CharterGate",
  displayName: "Charter Gate",
  pluralDisplayName: "Charter Gates",
  description: "A governance gate derived from the actor charter that validates observations before they are registered as Datoms.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    gateDescription: str(),
    isBlocking: bool(),
    adrReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIndicatorObservation = defineLink({
  apiName: "indicatorObservation",
  one: {
    object: objInequalityIndicator,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "indicator",
      displayName: "indicator",
      pluralDisplayName: "indicator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "indicatorId",
});

export const linkSourceProvidesObservation = defineLink({
  apiName: "sourceProvidesObservation",
  one: {
    object: objDataSource,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkRegionObservation = defineLink({
  apiName: "regionObservation",
  one: {
    object: objGeographicRegion,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "region",
      displayName: "region",
      pluralDisplayName: "region",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "regionId",
});

export const linkCellProcessesObservation = defineLink({
  apiName: "cellProcessesObservation",
  one: {
    object: objMeshCell,
    metadata: {
      apiName: "processedObservations",
      displayName: "processedObservations",
      pluralDisplayName: "processedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "cell",
      displayName: "cell",
      pluralDisplayName: "cell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkGateGuardsObservation = defineLink({
  apiName: "gateGuardsObservation",
  one: {
    object: objCharterGate,
    metadata: {
      apiName: "guardedObservations",
      displayName: "guardedObservations",
      pluralDisplayName: "guardedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "gate",
      displayName: "gate",
      pluralDisplayName: "gate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const actionRegisterInequalityIndicator = defineCreateObjectAction({
  objectType: objInequalityIndicator,
  apiName: "register-inequality-indicator",
  displayName: "Register Inequality Indicator",
  description: "Registers a new inequality indicator as a content-addressed Datom with normalized concept set.",
  status: "active",
  parameterConfiguration: {
    indicatorId: reqStr(),
    indicatorName: reqStr(),
    indicatorCategory: reqStr(),
    value: reqDbl(),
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
  description: "Triggers a read-only ingestion cycle from the specified published data source.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceName: reqStr(),
    sourceUrl: reqStr(),
    sourceTier: reqStr(),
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
  description: "Runs charter gate validation on a pending observation before Datom registration.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    observedAt: reqTs(),
    confidenceScore: reqDbl(),
    isNormalized: reqBool(),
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
  description: "Deploys or activates a Kotoba mesh cell within the KSE topology.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellName: reqStr(),
    cellScale: reqInt(),
    placementZone: reqStr(),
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
  description: "Juxtaposes an observation with kanae fiscal-flow datoms for contextual alignment (read-only, never explanatory).",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    observedAt: reqTs(),
    confidenceScore: reqDbl(),
    isNormalized: reqBool(),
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
  description: "Deactivates a charter gate pending ADR review or charter amendment.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateName: reqStr(),
    gateDescription: reqStr(),
    isBlocking: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
