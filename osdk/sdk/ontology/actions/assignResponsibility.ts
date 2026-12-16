import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignResponsibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedAt: {
      displayName: 'AssignedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assigneeName: {
      displayName: 'AssigneeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assignmentRole: {
      displayName: 'AssignmentRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authorityLevel: {
      displayName: 'AuthorityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Creates or updates a responsibility assignment linking a responsible party to a manufacturing process.
   */
  export interface Params {
    readonly assignedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assigneeName: ActionParam.PrimitiveType<'string'>;

    readonly assignmentRole: ActionParam.PrimitiveType<'string'>;

    readonly authorityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a responsibility assignment linking a responsible party to a manufacturing process.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignResponsibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignResponsibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a responsibility assignment linking a responsible party to a manufacturing process.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assignedAt]
 * @param {ActionParam.PrimitiveType<"string">} assigneeName
 * @param {ActionParam.PrimitiveType<"string">} assignmentRole
 * @param {ActionParam.PrimitiveType<"integer">} authorityLevel
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignResponsibility extends ActionDefinition<assignResponsibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignResponsibility';
    description: 'Creates or updates a responsibility assignment linking a responsible party to a manufacturing process.';
    displayName: 'Assign Responsibility';
    modifiedEntities: {
      ResponsibilityAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignResponsibility.ParamsDefinition;
    rid: 'ri.action.assign-responsibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-responsibility';

    signatures: assignResponsibility.Signatures;
  };
  apiName: 'assignResponsibility';
  type: 'action';
  unsanitizedApiName: 'assign-responsibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignResponsibility: assignResponsibility = {
  apiName: 'assignResponsibility',
  type: 'action',
  unsanitizedApiName: 'assign-responsibility',
  osdkMetadata: $osdkMetadata,
};
