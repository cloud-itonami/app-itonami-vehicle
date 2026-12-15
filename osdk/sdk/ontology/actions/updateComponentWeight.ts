import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateComponentWeight {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentCategory: {
      displayName: 'ComponentCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentName: {
      displayName: 'ComponentName';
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
    isStandardPart: {
      displayName: 'IsStandardPart';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materialGrade: {
      displayName: 'MaterialGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitWeightKg: {
      displayName: 'UnitWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Updates the unit weight specification for a vehicle component.
   */
  export interface Params {
    readonly componentCategory: ActionParam.PrimitiveType<'string'>;

    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStandardPart?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialGrade: ActionParam.PrimitiveType<'string'>;

    readonly unitWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the unit weight specification for a vehicle component.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateComponentWeight.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateComponentWeight.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the unit weight specification for a vehicle component.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentCategory
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStandardPart]
 * @param {ActionParam.PrimitiveType<"string">} materialGrade
 * @param {ActionParam.PrimitiveType<"double">} [unitWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateComponentWeight extends ActionDefinition<updateComponentWeight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateComponentWeight';
    description: 'Updates the unit weight specification for a vehicle component.';
    displayName: 'Update Component Weight';
    modifiedEntities: {
      VehicleComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: updateComponentWeight.ParamsDefinition;
    rid: 'ri.action.update-component-weight';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-component-weight';

    signatures: updateComponentWeight.Signatures;
  };
  apiName: 'updateComponentWeight';
  type: 'action';
  unsanitizedApiName: 'update-component-weight';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateComponentWeight: updateComponentWeight = {
  apiName: 'updateComponentWeight',
  type: 'action',
  unsanitizedApiName: 'update-component-weight',
  osdkMetadata: $osdkMetadata,
};
