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

export const objVehicleComponent = defineObject({
  apiName: "VehicleComponent",
  displayName: "Vehicle Component",
  pluralDisplayName: "Vehicle Components",
  description: "A physical automotive component tracked through its manufacturing lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    weightGrams: dbl(),
    isPrototype: bool(),
    lastModifiedAt: ts(),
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

export const objManufacturingProcess = defineObject({
  apiName: "ManufacturingProcess",
  displayName: "Manufacturing Process",
  pluralDisplayName: "Manufacturing Processes",
  description: "A defined manufacturing process step or workflow applied to vehicle components.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processName: str(),
    processStage: str(),
    estimatedDurationMinutes: int(),
    isAutomated: bool(),
    lastUpdatedAt: ts(),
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

export const objPatentLinkage = defineObject({
  apiName: "PatentLinkage",
  displayName: "Patent Linkage",
  pluralDisplayName: "Patent Linkages",
  description: "A linkage record connecting a vehicle component or process to an associated patent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patentNumber: str(),
    patentTitle: str(),
    linkageStrength: dbl(),
    isEnforced: bool(),
    registeredAt: ts(),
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

export const objResponsibilityAssignment = defineObject({
  apiName: "ResponsibilityAssignment",
  displayName: "Responsibility Assignment",
  pluralDisplayName: "Responsibility Assignments",
  description: "An assignment record mapping a responsible party to a manufacturing process or component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assigneeName: str(),
    assignmentRole: str(),
    authorityLevel: int(),
    isActive: bool(),
    assignedAt: ts(),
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
    isDeprecated: bool(),
    deprecationDate: ts(),
    compatibilityScore: dbl(),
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

export const objVehicleManufacturingPackage = defineObject({
  apiName: "VehicleManufacturingPackage",
  displayName: "Vehicle Manufacturing Package",
  pluralDisplayName: "Vehicle Manufacturing Packages",
  description: "A composite package bundling components, processes, and approvals for a vehicle manufacturing run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    packageName: str(),
    packageVersion: str(),
    isApproved: bool(),
    approvedAt: ts(),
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

export const linkComponentBelongsToProcess = defineLink({
  apiName: "componentBelongsToProcess",
  one: {
    object: objVehicleComponent,
    metadata: {
      apiName: "processes",
      displayName: "processes",
      pluralDisplayName: "processes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingProcess,
    metadata: {
      apiName: "components",
      displayName: "components",
      pluralDisplayName: "components",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessHasPatentLinkage = defineLink({
  apiName: "processHasPatentLinkage",
  one: {
    object: objManufacturingProcess,
    metadata: {
      apiName: "patentLinkages",
      displayName: "patentLinkages",
      pluralDisplayName: "patentLinkages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatentLinkage,
    metadata: {
      apiName: "process",
      displayName: "process",
      pluralDisplayName: "process",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessHasResponsibility = defineLink({
  apiName: "processHasResponsibility",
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
      apiName: "package",
      displayName: "package",
      pluralDisplayName: "package",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPackageUsesFileFormat = defineLink({
  apiName: "packageUsesFileFormat",
  one: {
    object: objVehicleManufacturingPackage,
    metadata: {
      apiName: "fileFormats",
      displayName: "fileFormats",
      pluralDisplayName: "fileFormats",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAutomotiveFileFormatCatalog,
    metadata: {
      apiName: "package",
      displayName: "package",
      pluralDisplayName: "package",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiVehicleManufacturingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiVehicleManufacturingGovernedRecords",
      displayName: "itonamiVehicleManufacturingGovernedRecords",
      pluralDisplayName: "itonamiVehicleManufacturingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleComponent,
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
  apiName: "itonamiVehicleManufacturingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiVehicleManufacturingDomainItems",
      displayName: "itonamiVehicleManufacturingDomainItems",
      pluralDisplayName: "itonamiVehicleManufacturingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleComponent,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveManufacturingPackage = defineCreateObjectAction({
  objectType: objVehicleManufacturingPackage,
  apiName: "approve-manufacturing-package",
  displayName: "Approve Manufacturing Package",
  description: "Approves a vehicle manufacturing package for production, setting the isApproved flag and recording the approval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    packageName: reqStr(),
    packageVersion: reqStr(),
    isApproved: reqBool(),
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
  description: "Creates or updates a responsibility assignment linking a responsible party to a manufacturing process.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assigneeName: reqStr(),
    assignmentRole: reqStr(),
    authorityLevel: reqInt(),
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
  description: "Marks an automotive file format as deprecated and records the deprecation date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formatName: reqStr(),
    formatExtension: reqStr(),
    isDeprecated: reqBool(),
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
  description: "Registers a new patent-to-component or patent-to-process linkage with computed linkage strength.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patentNumber: reqStr(),
    patentTitle: reqStr(),
    linkageStrength: reqDbl(),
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
  description: "Updates the weight specification of a vehicle component and records the modification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    weightGrams: reqDbl(),
    isPrototype: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
