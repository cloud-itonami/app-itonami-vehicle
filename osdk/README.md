<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-vehicle — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-vehicle-v1`
- **Display Name**: Itonami Vehicle Manufacturing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiVehicleManufacturingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiVehicleManufacturingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VehicleComponent` (PK: `entityId`) — A physical automotive component tracked through its manufacturing lifecycle.
- `ManufacturingProcess` (PK: `entityId`) — A defined manufacturing process step or workflow applied to vehicle components.
- `PatentLinkage` (PK: `entityId`) — A linkage record connecting a vehicle component or process to an associated patent.
- `ResponsibilityAssignment` (PK: `entityId`) — An assignment record mapping a responsible party to a manufacturing process or component.
- `AutomotiveFileFormatCatalog` (PK: `entityId`) — A catalog entry describing supported automotive file formats used in manufacturing data exchange.
- `VehicleManufacturingPackage` (PK: `entityId`) — A composite package bundling components, processes, and approvals for a vehicle manufacturing run.
