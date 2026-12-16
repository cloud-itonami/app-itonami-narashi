<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-narashi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-narashi-v1`
- **Display Name**: Narashi Inequality Observation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `narashiInequalityObservationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `narashiInequalityObservationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `InequalityIndicator` (PK: `indicatorId`) — A canonical inequality metric definition (Gini coefficient, poverty headcount ratio, income share by decile, SDG 10 shared-prosperity-premium) normalized to one concept set across
- `ObservationRecord` (PK: `observationId`) — A single inequality observation registered by narashi, linking an indicator to a geographic region and mesh cell at a given point in time.
- `GeographicRegion` (PK: `regionId`) — A geographic or jurisdictional region used to scope inequality observations, aligned with mesh cell placement.
- `MeshCell` (PK: `meshCellId`) — A Kotoba Mesh deployment cell that hosts observation processing for a geographic sub-region, deployed via the deployMeshCell action.
- `DataSource` (PK: `dataSourceId`) — An upstream data source (World Bank, UN Statistics Division, Our World in Data, or kanae fiscal-flow datoms) that narashi reads for inequality observations.
- `CharterGate` (PK: `charterGateId`) — A governance gate that must be satisfied before observations or mesh deployments are admitted into the narashi ontology, enforcing ADR-2607101800 and Tier-B actor constraints.
