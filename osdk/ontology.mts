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
  description: "Common governed interface for network-awai/app-contacts under ADR-2608130100 and ADR-0093.",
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

export const objContactIdentity = defineObject({
  apiName: "ContactIdentity",
  displayName: "Contact Identity",
  pluralDisplayName: "Contact Identitys",
  description: "Represents a user identity record in the AT Protocol contacts network, including handle, DID, and verification state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handle: str(),
    did: str(),
    verificationStatus: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFollowRelationship = defineObject({
  apiName: "FollowRelationship",
  displayName: "Follow Relationship",
  pluralDisplayName: "Follow Relationships",
  description: "A directed follow edge between two identities in the contacts graph, representing a social connection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    followCount: int(),
    isActive: bool(),
    statusLabel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurfaceArtifact = defineObject({
  apiName: "SurfaceArtifact",
  displayName: "Surface Artifact",
  pluralDisplayName: "Surface Artifacts",
  description: "A compiled WASM or EDN surface definition used to render the contacts UI within the AWAI platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    buildVersion: str(),
    isPublished: bool(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "Provenance metadata for a published surface artifact, including publication target and integrity hashes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationTarget: str(),
    integrityHash: str(),
    publishedAt: ts(),
    rollbackAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpComponent = defineObject({
  apiName: "McpComponent",
  displayName: "MCP Component",
  pluralDisplayName: "MCP Components",
  description: "A Model Context Protocol component that exposes contacts data through an XRPC proxy interface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    proxyEndpoint: str(),
    requestCount: int(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationEvent = defineObject({
  apiName: "MigrationEvent",
  displayName: "Migration Event",
  pluralDisplayName: "Migration Events",
  description: "A record of schema or data migration applied to the contacts ontology during a wave transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationScript: str(),
    waveNumber: int(),
    isReversible: bool(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIdentityFollows = defineLink({
  apiName: "identityFollows",
  one: {
    object: objContactIdentity,
    metadata: {
      apiName: "followRelationships",
      displayName: "followRelationships",
      pluralDisplayName: "followRelationships",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFollowRelationship,
    metadata: {
      apiName: "sourceIdentity",
      displayName: "sourceIdentity",
      pluralDisplayName: "sourceIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurfaceHasPublication = defineLink({
  apiName: "surfaceHasPublication",
  one: {
    object: objSurfaceArtifact,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "sourceSurface",
      displayName: "sourceSurface",
      pluralDisplayName: "sourceSurface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMcpServesSurface = defineLink({
  apiName: "mcpServesSurface",
  one: {
    object: objMcpComponent,
    metadata: {
      apiName: "servedSurfaces",
      displayName: "servedSurfaces",
      pluralDisplayName: "servedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurfaceArtifact,
    metadata: {
      apiName: "servingComponent",
      displayName: "servingComponent",
      pluralDisplayName: "servingComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationAffectsSurface = defineLink({
  apiName: "migrationAffectsSurface",
  one: {
    object: objMigrationEvent,
    metadata: {
      apiName: "affectedSurfaces",
      displayName: "affectedSurfaces",
      pluralDisplayName: "affectedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurfaceArtifact,
    metadata: {
      apiName: "sourceMigration",
      displayName: "sourceMigration",
      pluralDisplayName: "sourceMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityHasComponent = defineLink({
  apiName: "identityHasComponent",
  one: {
    object: objContactIdentity,
    metadata: {
      apiName: "ownedComponents",
      displayName: "ownedComponents",
      pluralDisplayName: "ownedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpComponent,
    metadata: {
      apiName: "ownerIdentity",
      displayName: "ownerIdentity",
      pluralDisplayName: "ownerIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterContactIdentity = defineCreateObjectAction({
  objectType: objContactIdentity,
  apiName: "register-contact-identity",
  displayName: "Register Contact Identity",
  description: "Creates a new ContactIdentity record with handle, DID, and initial verification state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handle: reqStr(),
    did: reqStr(),
    verificationStatus: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSurfaceArtifact = defineCreateObjectAction({
  objectType: objSurfaceArtifact,
  apiName: "publish-surface-artifact",
  displayName: "Publish Surface Artifact",
  description: "Marks a SurfaceArtifact as published and triggers creation of a linked PublicationRecord.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    buildVersion: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployMcpComponent = defineCreateObjectAction({
  objectType: objMcpComponent,
  apiName: "deploy-mcp-component",
  displayName: "Deploy MCP Component",
  description: "Updates the proxy endpoint and increments the deployment timestamp for an MCP component.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    proxyEndpoint: reqStr(),
    requestCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteMigrationEvent = defineCreateObjectAction({
  objectType: objMigrationEvent,
  apiName: "execute-migration-event",
  displayName: "Execute Migration Event",
  description: "Records the execution of a migration script against the contacts ontology for the specified wave.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationScript: reqStr(),
    waveNumber: reqInt(),
    isReversible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeFollowRelationship = defineCreateObjectAction({
  objectType: objFollowRelationship,
  apiName: "revoke-follow-relationship",
  displayName: "Revoke Follow Relationship",
  description: "Sets the isActive property to false on a FollowRelationship, removing the social connection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    followCount: reqInt(),
    isActive: reqBool(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
