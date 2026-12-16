<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-renrakusaki — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-renrakusaki-v1`
- **Display Name**: App Contacts Network Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `networkAwaiAppRenrakusakiToRepositoryAnchor` -> `gov.RepositoryAnchor`, `networkAwaiAppRenrakusakiToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ContactIdentity` (PK: `entityId`) — A registered identity within the contacts network, representing a user or agent that participates in follow relationships and surface interactions.
- `FollowRelationship` (PK: `relationshipId`) — A directed follow edge between two contact identities, governing visibility and interaction permissions within the contacts surface.
- `McpComponent` (PK: `componentId`) — A Model Context Protocol component deployed within the contacts surface, providing tooling and agent capabilities.
- `SurfaceArtifact` (PK: `artifactId`) — A compiled or published artifact representing the contacts surface, including WASM modules and EDN surface definitions.
- `MigrationEvent` (PK: `eventId`) — A recorded event in the migration pipeline, tracking schema or data transitions between ontology versions.
- `PublicationRecord` (PK: `publicationId`) — A record tracking the publication of a surface artifact or MCP component to the contacts surface environment.
