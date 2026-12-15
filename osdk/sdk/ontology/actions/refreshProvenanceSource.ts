import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshProvenanceSource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasRedirect: {
      displayName: 'HasRedirect';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isAccessible: {
      displayName: 'IsAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerified: {
      displayName: 'LastVerified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resolvedUrl: {
      displayName: 'ResolvedUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceName: {
      displayName: 'SourceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Re-fetches a provenance source URL to check accessibility, detect redirects, and update the lastVerified timestamp and availability flags.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasRedirect?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resolvedUrl: ActionParam.PrimitiveType<'string'>;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-fetches a provenance source URL to check accessibility, detect redirects, and update the lastVerified timestamp and availability flags.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshProvenanceSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshProvenanceSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-fetches a provenance source URL to check accessibility, detect redirects, and update the lastVerified timestamp and availability flags.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasRedirect]
 * @param {ActionParam.PrimitiveType<"boolean">} [isAccessible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerified]
 * @param {ActionParam.PrimitiveType<"string">} resolvedUrl
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshProvenanceSource extends ActionDefinition<refreshProvenanceSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshProvenanceSource';
    description: 'Re-fetches a provenance source URL to check accessibility, detect redirects, and update the lastVerified timestamp and availability flags.';
    displayName: 'Refresh Provenance Source';
    modifiedEntities: {
      ProvenanceSource: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshProvenanceSource.ParamsDefinition;
    rid: 'ri.action.refresh-provenance-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-provenance-source';

    signatures: refreshProvenanceSource.Signatures;
  };
  apiName: 'refreshProvenanceSource';
  type: 'action';
  unsanitizedApiName: 'refresh-provenance-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshProvenanceSource: refreshProvenanceSource = {
  apiName: 'refreshProvenanceSource',
  type: 'action',
  unsanitizedApiName: 'refresh-provenance-source',
  osdkMetadata: $osdkMetadata,
};
