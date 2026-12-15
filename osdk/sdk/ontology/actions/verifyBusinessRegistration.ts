import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyBusinessRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cepiciReference: {
      displayName: 'CepiciReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rccmNumber: {
      displayName: 'RccmNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationType: {
      displayName: 'RegistrationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxStatus: {
      displayName: 'TaxStatus';
      multiplicity: false;
      nullable: true;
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
   * Initiates verification of a business or tax registration against RCCM and CEPICI-DGI records, updating the taxStatus field.
   */
  export interface Params {
    readonly cepiciReference: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rccmNumber: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationType: ActionParam.PrimitiveType<'string'>;

    readonly taxStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates verification of a business or tax registration against RCCM and CEPICI-DGI records, updating the taxStatus field.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyBusinessRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyBusinessRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates verification of a business or tax registration against RCCM and CEPICI-DGI records, updating the taxStatus field.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cepiciReference
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} rccmNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"string">} registrationType
 * @param {ActionParam.PrimitiveType<"string">} [taxStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyBusinessRegistration extends ActionDefinition<verifyBusinessRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyBusinessRegistration';
    description: 'Initiates verification of a business or tax registration against RCCM and CEPICI-DGI records, updating the taxStatus field.';
    displayName: 'Verify Business Registration';
    modifiedEntities: {
      BusinessRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyBusinessRegistration.ParamsDefinition;
    rid: 'ri.action.verify-business-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-business-registration';

    signatures: verifyBusinessRegistration.Signatures;
  };
  apiName: 'verifyBusinessRegistration';
  type: 'action';
  unsanitizedApiName: 'verify-business-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyBusinessRegistration: verifyBusinessRegistration = {
  apiName: 'verifyBusinessRegistration',
  type: 'action',
  unsanitizedApiName: 'verify-business-registration',
  osdkMetadata: $osdkMetadata,
};
