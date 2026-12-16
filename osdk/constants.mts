export const REPO_FULL_NAME = "cloud-itonami/app-itonami-narashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-narashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.narashiinequalityobservation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNarashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Narashi Inequality Observation Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology for registering, normalizing, and mesh-deploying global economic-inequality observations (Gini, poverty headcount, income share, SDG 10) as content-addressed Kotoba Datoms" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "narashiInequalityObservationToRepositoryAnchor",
    "fromObject": "InequalityIndicator",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "narashiInequalityObservationToCanonicalParent",
    "fromObject": "InequalityIndicator",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/narashi-inequality-observation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InequalityIndicator": "indicatorId",
  "ObservationRecord": "observationId",
  "GeographicRegion": "regionId",
  "MeshCell": "meshCellId",
  "DataSource": "dataSourceId",
  "CharterGate": "charterGateId"
} as const;
export const ACTION_BINDINGS = {
  "register-inequality-indicator": {
    "objectType": "InequalityIndicator",
    "primaryKey": "indicatorId"
  },
  "validate-observation": {
    "objectType": "ObservationRecord",
    "primaryKey": "observationId"
  },
  "deploy-mesh-cell": {
    "objectType": "MeshCell",
    "primaryKey": "meshCellId"
  },
  "sync-data-source": {
    "objectType": "DataSource",
    "primaryKey": "dataSourceId"
  },
  "deactivate-charter-gate": {
    "objectType": "CharterGate",
    "primaryKey": "charterGateId"
  },
  "cross-reference-kanae": {
    "objectType": "ObservationRecord",
    "primaryKey": "observationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
