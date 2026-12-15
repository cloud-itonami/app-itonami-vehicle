import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deprecateFileFormat {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogedAt: {
      displayName: 'CatalogedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    formatExtension: {
      displayName: 'FormatExtension';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    formatName: {
      displayName: 'FormatName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    formatVersion: {
      displayName: 'FormatVersion';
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
    isDeprecated: {
      displayName: 'IsDeprecated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Flags an automotive file format entry as deprecated in the catalog.
   */
  export interface Params {
    readonly catalogedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formatExtension: ActionParam.PrimitiveType<'string'>;

    readonly formatName: ActionParam.PrimitiveType<'string'>;

    readonly formatVersion: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeprecated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags an automotive file format entry as deprecated in the catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deprecateFileFormat.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deprecateFileFormat.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags an automotive file format entry as deprecated in the catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [catalogedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} formatExtension
 * @param {ActionParam.PrimitiveType<"string">} formatName
 * @param {ActionParam.PrimitiveType<"string">} formatVersion
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeprecated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deprecateFileFormat extends ActionDefinition<deprecateFileFormat.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecateFileFormat';
    description: 'Flags an automotive file format entry as deprecated in the catalog.';
    displayName: 'Deprecate File Format';
    modifiedEntities: {
      AutomotiveFileFormatCatalog: {
        created: true;
        modified: false;
      };
    };
    parameters: deprecateFileFormat.ParamsDefinition;
    rid: 'ri.action.deprecate-file-format';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deprecate-file-format';

    signatures: deprecateFileFormat.Signatures;
  };
  apiName: 'deprecateFileFormat';
  type: 'action';
  unsanitizedApiName: 'deprecate-file-format';
  osdkMetadata: typeof $osdkMetadata;
}

export const deprecateFileFormat: deprecateFileFormat = {
  apiName: 'deprecateFileFormat',
  type: 'action',
  unsanitizedApiName: 'deprecate-file-format',
  osdkMetadata: $osdkMetadata,
};
