export const REPO_FULL_NAME = "cloud-itonami/app-itonami-vehicle" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-vehicle-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamivehiclemanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVehicle" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Vehicle Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for automotive component manufacturing, patent linkage, and responsibility assignment within the Itonami vehicle production platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiVehicleManufacturingToRepositoryAnchor",
    "fromObject": "VehicleComponent",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiVehicleManufacturingToCanonicalParent",
    "fromObject": "VehicleComponent",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-vehicle-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VehicleComponent": "entityId",
  "ManufacturingProcess": "entityId",
  "PatentLinkage": "entityId",
  "ResponsibilityAssignment": "entityId",
  "AutomotiveFileFormatCatalog": "entityId",
  "VehicleManufacturingPackage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-manufacturing-package": {
    "objectType": "VehicleManufacturingPackage",
    "primaryKey": "entityId"
  },
  "assign-responsibility": {
    "objectType": "ResponsibilityAssignment",
    "primaryKey": "entityId"
  },
  "deprecate-file-format": {
    "objectType": "AutomotiveFileFormatCatalog",
    "primaryKey": "entityId"
  },
  "register-patent-linkage": {
    "objectType": "PatentLinkage",
    "primaryKey": "entityId"
  },
  "update-component-weight": {
    "objectType": "VehicleComponent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
