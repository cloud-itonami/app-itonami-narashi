export const REPO_FULL_NAME = "cloud-itonami/app-itonami-narashi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-narashi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.narashiinequalityobservation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNarashi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Narashi Inequality Observation Ontology" as const;
export const ONTOLOGY_SUMMARY = "A domain ontology for registering, normalizing, and cross-referencing global economic-inequality indicators (Gini, poverty headcount, income share, SDG 10) as content-addressed Datoms across multiple" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "DataSource": "sourceId",
  "GeographicRegion": "regionId",
  "ObservationRecord": "observationId",
  "MeshCell": "cellId",
  "CharterGate": "gateId"
} as const;
export const ACTION_BINDINGS = {
  "register-inequality-indicator": {
    "objectType": "InequalityIndicator",
    "primaryKey": "indicatorId"
  },
  "sync-data-source": {
    "objectType": "DataSource",
    "primaryKey": "sourceId"
  },
  "validate-observation": {
    "objectType": "ObservationRecord",
    "primaryKey": "observationId"
  },
  "deploy-mesh-cell": {
    "objectType": "MeshCell",
    "primaryKey": "cellId"
  },
  "cross-reference-kanae": {
    "objectType": "ObservationRecord",
    "primaryKey": "observationId"
  },
  "deactivate-charter-gate": {
    "objectType": "CharterGate",
    "primaryKey": "gateId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
