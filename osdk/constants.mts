export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-civ" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.civmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Civ" as const;
export const ONTOLOGY_DISPLAY_NAME = "Côte d'Ivoire Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for public-sector market-entry compliance, procurement, and business/tax registration in the Republic of Côte d'Ivoire, tracking RCCM/CEPICI registrations, ANRMP/ARCOP procurement ph" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/civ-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryActor": "entityId",
  "ProcurementPhase": "entityId",
  "BusinessRegistration": "entityId",
  "StatuteCatalog": "entityId",
  "ProvenanceSource": "entityId",
  "GovernanceRule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-actor": {
    "objectType": "MarketEntryActor",
    "primaryKey": "entityId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "entityId"
  },
  "verify-business-registration": {
    "objectType": "BusinessRegistration",
    "primaryKey": "entityId"
  },
  "refresh-provenance-source": {
    "objectType": "ProvenanceSource",
    "primaryKey": "entityId"
  },
  "enforce-governance-rule": {
    "objectType": "GovernanceRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
