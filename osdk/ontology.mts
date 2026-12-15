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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-pan under ADR-2608130100 and ADR-0093.",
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

export const objOperatorBlueprint = defineObject({
  apiName: "OperatorBlueprint",
  displayName: "Operator Blueprint",
  pluralDisplayName: "Operator Blueprints",
  description: "An incorporated operator entity (e.g. cloud-itonami-cofog, cloud-itonami-isco) that seeks market-entry compliance support in Panama.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorCode: str(),
    incorporationDate: ts(),
    isActive: bool(),
    sociedadAnonimaId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFiling = defineObject({
  apiName: "RegulatoryFiling",
  displayName: "Regulatory Filing",
  pluralDisplayName: "Regulatory Filings",
  description: "A filing record submitted to a Panamanian regulatory body such as DGI, MICI, or DGCP.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingType: str(),
    regulatoryBody: str(),
    submissionDate: ts(),
    isCommitted: bool(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Procurement Registration",
  pluralDisplayName: "Procurement Registrations",
  description: "A registration record for participating in Panamanian public procurement via PanamaCompra/DGCP.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    registrationDate: ts(),
    isExpired: bool(),
    localContentScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceCheck = defineObject({
  apiName: "ComplianceCheck",
  displayName: "Compliance Check",
  pluralDisplayName: "Compliance Checks",
  description: "A single compliance check evaluated by the Market-Entry Compliance Governor against a regulatory requirement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkType: str(),
    isViolation: bool(),
    checkTimestamp: ts(),
    severity: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "An assessment of regulatory requirements and obligations for a specific jurisdiction (Panama/PAN).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    assessmentDate: ts(),
    requirementCount: int(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the Market-Entry Compliance Governor after evaluating all compliance checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionTimestamp: ts(),
    overallStatus: str(),
    violationCount: int(),
    isAutoApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasFiling = defineLink({
  apiName: "operatorHasFiling",
  one: {
    object: objOperatorBlueprint,
    metadata: {
      apiName: "filings",
      displayName: "filings",
      pluralDisplayName: "filings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryFiling,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHasProcurementRegistration = defineLink({
  apiName: "operatorHasProcurementRegistration",
  one: {
    object: objOperatorBlueprint,
    metadata: {
      apiName: "procurementRegistrations",
      displayName: "procurementRegistrations",
      pluralDisplayName: "procurementRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingEvaluatedByCheck = defineLink({
  apiName: "filingEvaluatedByCheck",
  one: {
    object: objRegulatoryFiling,
    metadata: {
      apiName: "checks",
      displayName: "checks",
      pluralDisplayName: "checks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceCheck,
    metadata: {
      apiName: "filing",
      displayName: "filing",
      pluralDisplayName: "filing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionAssessedForOperator = defineLink({
  apiName: "jurisdictionAssessedForOperator",
  one: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "assessedOperators",
      displayName: "assessedOperators",
      pluralDisplayName: "assessedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorBlueprint,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionCoversChecks = defineLink({
  apiName: "governorDecisionCoversChecks",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "coveredChecks",
      displayName: "coveredChecks",
      pluralDisplayName: "coveredChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceCheck,
    metadata: {
      apiName: "governorDecision",
      displayName: "governorDecision",
      pluralDisplayName: "governorDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterOperatorBlueprint = defineCreateObjectAction({
  objectType: objOperatorBlueprint,
  apiName: "register-operator-blueprint",
  displayName: "Register Operator Blueprint",
  description: "Register a new operator blueprint entity for market-entry compliance tracking in Panama.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorCode: reqStr(),
    incorporationDate: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRegulatoryFiling = defineCreateObjectAction({
  objectType: objRegulatoryFiling,
  apiName: "submit-regulatory-filing",
  displayName: "Submit Regulatory Filing",
  description: "Create and submit a regulatory filing to the appropriate Panamanian authority (DGI, MICI, or DGCP).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingType: reqStr(),
    regulatoryBody: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateComplianceCheck = defineCreateObjectAction({
  objectType: objComplianceCheck,
  apiName: "evaluate-compliance-check",
  displayName: "Evaluate Compliance Check",
  description: "Run a single compliance check against a regulatory requirement and record the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkType: reqStr(),
    isViolation: reqBool(),
    checkTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Aggregate all compliance checks and produce a final governor decision for the operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionTimestamp: reqTs(),
    overallStatus: reqStr(),
    violationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessJurisdictionRequirements = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "assess-jurisdiction-requirements",
  displayName: "Assess Jurisdiction Requirements",
  description: "Perform a comprehensive assessment of all regulatory requirements for a given jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3166Code: reqStr(),
    assessmentDate: reqTs(),
    requirementCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
