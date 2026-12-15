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
  description: "Common governed interface for cloud-itonami/app-itonami-vehicle under ADR-2608130100 and ADR-0093.",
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

export const objVehicleManufacturingPackage = defineObject({
  apiName: "VehicleManufacturingPackage",
  displayName: "Vehicle Manufacturing Package",
  pluralDisplayName: "Vehicle Manufacturing Packages",
  description: "A top-level manufacturing package defining the complete build specification for a vehicle model or variant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    packageName: str(),
    vehicleModelCode: str(),
    manufacturingStandard: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicleComponent = defineObject({
  apiName: "VehicleComponent",
  displayName: "Vehicle Component",
  pluralDisplayName: "Vehicle Components",
  description: "An individual component or subassembly referenced within a manufacturing package.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    componentCategory: str(),
    materialGrade: str(),
    unitWeightKg: dbl(),
    isStandardPart: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturingProcess = defineObject({
  apiName: "ManufacturingProcess",
  displayName: "Manufacturing Process",
  pluralDisplayName: "Manufacturing Processes",
  description: "An intermediate or final manufacturing process step within the production workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processName: str(),
    processStage: str(),
    estimatedDurationMinutes: int(),
    isAutomated: bool(),
    lastExecutedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResponsibilityAssignment = defineObject({
  apiName: "ResponsibilityAssignment",
  displayName: "Responsibility Assignment",
  pluralDisplayName: "Responsibility Assignments",
  description: "A node in the responsibility assignment graph linking a process or component to an accountable entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assigneeName: str(),
    assignmentRole: str(),
    leiIdentifier: str(),
    isPrimaryAssignee: bool(),
    assignedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatentLinkage = defineObject({
  apiName: "PatentLinkage",
  displayName: "Patent Linkage",
  pluralDisplayName: "Patent Linkages",
  description: "A linkage record connecting a manufacturing artifact to a patent or intellectual property reference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patentNumber: str(),
    patentTitle: str(),
    jurisdictionCode: str(),
    isGranted: bool(),
    filingDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAutomotiveFileFormatCatalog = defineObject({
  apiName: "AutomotiveFileFormatCatalog",
  displayName: "Automotive File Format Catalog",
  pluralDisplayName: "Automotive File Format Catalogs",
  description: "A catalog entry describing supported automotive file formats used in manufacturing data exchange.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formatName: str(),
    formatExtension: str(),
    formatVersion: str(),
    isDeprecated: bool(),
    catalogedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPackageContainsComponent = defineLink({
  apiName: "packageContainsComponent",
  one: {
    object: objVehicleManufacturingPackage,
    metadata: {
      apiName: "components",
      displayName: "components",
      pluralDisplayName: "components",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleComponent,
    metadata: {
      apiName: "parentPackage",
      displayName: "parentPackage",
      pluralDisplayName: "parentPackage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessAssignedToResponsibility = defineLink({
  apiName: "processAssignedToResponsibility",
  one: {
    object: objManufacturingProcess,
    metadata: {
      apiName: "responsibilityAssignments",
      displayName: "responsibilityAssignments",
      pluralDisplayName: "responsibilityAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResponsibilityAssignment,
    metadata: {
      apiName: "process",
      displayName: "process",
      pluralDisplayName: "process",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentReferencedByProcess = defineLink({
  apiName: "componentReferencedByProcess",
  one: {
    object: objVehicleComponent,
    metadata: {
      apiName: "referencingProcesses",
      displayName: "referencingProcesses",
      pluralDisplayName: "referencingProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingProcess,
    metadata: {
      apiName: "component",
      displayName: "component",
      pluralDisplayName: "component",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPatentLinkedToPackage = defineLink({
  apiName: "patentLinkedToPackage",
  one: {
    object: objPatentLinkage,
    metadata: {
      apiName: "linkedPackages",
      displayName: "linkedPackages",
      pluralDisplayName: "linkedPackages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleManufacturingPackage,
    metadata: {
      apiName: "patentLinkage",
      displayName: "patentLinkage",
      pluralDisplayName: "patentLinkage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFormatUsedByProcess = defineLink({
  apiName: "formatUsedByProcess",
  one: {
    object: objAutomotiveFileFormatCatalog,
    metadata: {
      apiName: "usedByProcesses",
      displayName: "usedByProcesses",
      pluralDisplayName: "usedByProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingProcess,
    metadata: {
      apiName: "formatCatalogEntry",
      displayName: "formatCatalogEntry",
      pluralDisplayName: "formatCatalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveManufacturingPackage = defineCreateObjectAction({
  objectType: objVehicleManufacturingPackage,
  apiName: "approve-manufacturing-package",
  displayName: "Approve Manufacturing Package",
  description: "Marks a vehicle manufacturing package as approved after review completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    packageName: reqStr(),
    vehicleModelCode: reqStr(),
    manufacturingStandard: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignResponsibility = defineCreateObjectAction({
  objectType: objResponsibilityAssignment,
  apiName: "assign-responsibility",
  displayName: "Assign Responsibility",
  description: "Creates or updates a responsibility assignment linking an entity to a manufacturing process or component.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assigneeName: reqStr(),
    assignmentRole: reqStr(),
    leiIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPatentLinkage = defineCreateObjectAction({
  objectType: objPatentLinkage,
  apiName: "register-patent-linkage",
  displayName: "Register Patent Linkage",
  description: "Registers a new patent or IP linkage against a manufacturing artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patentNumber: reqStr(),
    patentTitle: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateFileFormat = defineCreateObjectAction({
  objectType: objAutomotiveFileFormatCatalog,
  apiName: "deprecate-file-format",
  displayName: "Deprecate File Format",
  description: "Flags an automotive file format entry as deprecated in the catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formatName: reqStr(),
    formatExtension: reqStr(),
    formatVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateComponentWeight = defineCreateObjectAction({
  objectType: objVehicleComponent,
  apiName: "update-component-weight",
  displayName: "Update Component Weight",
  description: "Updates the unit weight specification for a vehicle component.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    componentCategory: reqStr(),
    materialGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
