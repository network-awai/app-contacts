export const REPO_FULL_NAME = "network-awai/app-contacts" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-contacts-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.networkawaicontacts" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppContacts" as const;
export const ONTOLOGY_DISPLAY_NAME = "AWAI Contacts Network" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the AT Protocol contacts surface, covering identity records, follow graphs, surface artifacts, and publication provenance within the network-awai ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/network-awai-contacts-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ContactIdentity": "entityId",
  "FollowRelationship": "entityId",
  "SurfaceArtifact": "entityId",
  "PublicationRecord": "entityId",
  "McpComponent": "entityId",
  "MigrationEvent": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-contact-identity": {
    "objectType": "ContactIdentity",
    "primaryKey": "entityId"
  },
  "publish-surface-artifact": {
    "objectType": "SurfaceArtifact",
    "primaryKey": "entityId"
  },
  "deploy-mcp-component": {
    "objectType": "McpComponent",
    "primaryKey": "entityId"
  },
  "execute-migration-event": {
    "objectType": "MigrationEvent",
    "primaryKey": "entityId"
  },
  "revoke-follow-relationship": {
    "objectType": "FollowRelationship",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
