export const REPO_FULL_NAME = "network-awai/app-renrakusaki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-renrakusaki-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.networkawaiappcontacts" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppRenrakusaki" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Contacts Network Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the network-awai/app-renrakusaki repository governing contact identities, follow relationships, MCP components, surface artifacts, migration events, and publication records within a Palantir" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "networkAwaiAppRenrakusakiToRepositoryAnchor",
    "fromObject": "ContactIdentity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "networkAwaiAppRenrakusakiToCanonicalParent",
    "fromObject": "ContactIdentity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/network-awai-app-renrakusaki-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ContactIdentity": "entityId",
  "FollowRelationship": "relationshipId",
  "McpComponent": "componentId",
  "SurfaceArtifact": "artifactId",
  "MigrationEvent": "eventId",
  "PublicationRecord": "publicationId"
} as const;
export const ACTION_BINDINGS = {
  "register-contact-identity": {
    "objectType": "ContactIdentity",
    "primaryKey": "entityId"
  },
  "revoke-follow-relationship": {
    "objectType": "FollowRelationship",
    "primaryKey": "relationshipId"
  },
  "deploy-mcp-component": {
    "objectType": "McpComponent",
    "primaryKey": "componentId"
  },
  "publish-surface-artifact": {
    "objectType": "SurfaceArtifact",
    "primaryKey": "artifactId"
  },
  "execute-migration-event": {
    "objectType": "MigrationEvent",
    "primaryKey": "eventId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
