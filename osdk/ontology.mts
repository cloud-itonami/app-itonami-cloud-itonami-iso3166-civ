import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objMarketEntryActor = defineObject({
  apiName: "MarketEntryActor",
  displayName: "Market-Entry Compliance Actor",
  pluralDisplayName: "Market-Entry Compliance Actors",
  description: "The governed public-sector market-entry compliance actor for CIV, modeled after the OHADA member-state architecture shared with TGO, CMR, and BEN catalogs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    blueprintId: str(),
    license: str(),
    status: str(),
    endpointUrl: str(),
    healthPath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase in the public-procurement lifecycle governed by the Code des marchés publics and ANRMP/ARCOP e-procurement regulations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseLabel: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    regulatoryBasis: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessRegistration = defineObject({
  apiName: "BusinessRegistration",
  displayName: "Business & Tax Registration",
  pluralDisplayName: "Business & Tax Registrations",
  description: "A business or tax registration record tracked via RCCM and CEPICI-DGI, the commercial registry and investment promotion center of Côte d'Ivoire.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rccmNumber: str(),
    cepiciReference: str(),
    registrationType: str(),
    taxStatus: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteCatalog = defineObject({
  apiName: "StatuteCatalog",
  displayName: "Statute Catalog",
  pluralDisplayName: "Statute Catalogs",
  description: "A catalog of general-law statutes orthogonal to the market-entry procurement statutes, maintained in src/statute/facts.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteCode: str(),
    statuteTitle: str(),
    jurisdiction: str(),
    isInForce: bool(),
    effectiveDate: ts(),
    catalogVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceSource = defineObject({
  apiName: "ProvenanceSource",
  displayName: "Provenance Source",
  pluralDisplayName: "Provenance Sources",
  description: "An external provenance source (URL, registry, or document) cited by facts modules, with redirect and availability tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    resolvedUrl: str(),
    sourceName: str(),
    isAccessible: bool(),
    hasRedirect: bool(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRule = defineObject({
  apiName: "GovernanceRule",
  displayName: "Governance Rule",
  pluralDisplayName: "Governance Rules",
  description: "A governance rule enforced by the market-entry-compliance-governor, constraining actor behavior and catalog integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleDescription: str(),
    severity: str(),
    isEnforced: bool(),
    appliesTo: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorHasProcurementPhase = defineLink({
  apiName: "actorHasProcurementPhase",
  one: {
    object: objMarketEntryActor,
    metadata: {
      apiName: "procurementPhases",
      displayName: "procurementPhases",
      pluralDisplayName: "procurementPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "governingActor",
      displayName: "governingActor",
      pluralDisplayName: "governingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorHasBusinessRegistration = defineLink({
  apiName: "actorHasBusinessRegistration",
  one: {
    object: objMarketEntryActor,
    metadata: {
      apiName: "businessRegistrations",
      displayName: "businessRegistrations",
      pluralDisplayName: "businessRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "governingActor",
      displayName: "governingActor",
      pluralDisplayName: "governingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementPhaseCitesProvenance = defineLink({
  apiName: "procurementPhaseCitesProvenance",
  one: {
    object: objProcurementPhase,
    metadata: {
      apiName: "citedProvenanceSources",
      displayName: "citedProvenanceSources",
      pluralDisplayName: "citedProvenanceSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceSource,
    metadata: {
      apiName: "citedByPhases",
      displayName: "citedByPhases",
      pluralDisplayName: "citedByPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteCatalogContainsStatute = defineLink({
  apiName: "statuteCatalogContainsStatute",
  one: {
    object: objStatuteCatalog,
    metadata: {
      apiName: "catalogProvenanceSources",
      displayName: "catalogProvenanceSources",
      pluralDisplayName: "catalogProvenanceSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceSource,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceRuleConstrainsActor = defineLink({
  apiName: "governanceRuleConstrainsActor",
  one: {
    object: objGovernanceRule,
    metadata: {
      apiName: "constrainedActors",
      displayName: "constrainedActors",
      pluralDisplayName: "constrainedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryActor,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMarketEntryActor = defineCreateObjectAction({
  objectType: objMarketEntryActor,
  apiName: "register-market-entry-actor",
  displayName: "Register Market-Entry Actor",
  description: "Registers a new market-entry compliance actor for a given ISO 3166 country code, initializing the blueprint, endpoint, and governance configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3166Code: reqStr(),
    blueprintId: reqStr(),
    license: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transitions a procurement record to the next phase in the lifecycle, validating that the phase is mandatory and the regulatory basis is current.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseCode: reqStr(),
    phaseLabel: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyBusinessRegistration = defineCreateObjectAction({
  objectType: objBusinessRegistration,
  apiName: "verify-business-registration",
  displayName: "Verify Business Registration",
  description: "Initiates verification of a business or tax registration against RCCM and CEPICI-DGI records, updating the taxStatus field.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rccmNumber: reqStr(),
    cepiciReference: reqStr(),
    registrationType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshProvenanceSource = defineCreateObjectAction({
  objectType: objProvenanceSource,
  apiName: "refresh-provenance-source",
  displayName: "Refresh Provenance Source",
  description: "Re-fetches a provenance source URL to check accessibility, detect redirects, and update the lastVerified timestamp and availability flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    resolvedUrl: reqStr(),
    sourceName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernanceRule = defineCreateObjectAction({
  objectType: objGovernanceRule,
  apiName: "enforce-governance-rule",
  displayName: "Enforce Governance Rule",
  description: "Applies a governance rule to the target actor, evaluating compliance and logging any violations to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleDescription: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
