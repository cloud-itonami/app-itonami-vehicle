export const REPO_FULL_NAME = "cloud-itonami/app-itonami-vehicle" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-vehicle-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamivehiclemanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVehicle" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Vehicle Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for automotive manufacturing packages, vehicle components, manufacturing processes, and responsibility assignment graphs within the Itonami vehicle platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-vehicle-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VehicleManufacturingPackage": "entityId",
  "VehicleComponent": "entityId",
  "ManufacturingProcess": "entityId",
  "ResponsibilityAssignment": "entityId",
  "PatentLinkage": "entityId",
  "AutomotiveFileFormatCatalog": "entityId"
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
  "register-patent-linkage": {
    "objectType": "PatentLinkage",
    "primaryKey": "entityId"
  },
  "deprecate-file-format": {
    "objectType": "AutomotiveFileFormatCatalog",
    "primaryKey": "entityId"
  },
  "update-component-weight": {
    "objectType": "VehicleComponent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
