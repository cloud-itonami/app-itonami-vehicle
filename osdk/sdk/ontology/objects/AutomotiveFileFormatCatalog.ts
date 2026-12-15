import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ManufacturingProcess } from './ManufacturingProcess.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AutomotiveFileFormatCatalog {
  export type PropertyKeys =
    | 'catalogedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'formatExtension'
    | 'formatName'
    | 'formatVersion'
    | 'governanceStatus'
    | 'isDeprecated'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly usedByProcesses: ManufacturingProcess.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CatalogedAt'
     */
    readonly catalogedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FormatExtension'
     */
    readonly formatExtension: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FormatName'
     */
    readonly formatName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FormatVersion'
     */
    readonly formatVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDeprecated'
     */
    readonly isDeprecated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AutomotiveFileFormatCatalog, AutomotiveFileFormatCatalog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AutomotiveFileFormatCatalog.Props = keyof AutomotiveFileFormatCatalog.Props,
  > = $Osdk.Instance<AutomotiveFileFormatCatalog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AutomotiveFileFormatCatalog.Props = keyof AutomotiveFileFormatCatalog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AutomotiveFileFormatCatalog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AutomotiveFileFormatCatalog';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AutomotiveFileFormatCatalog.ObjectSet;
    props: AutomotiveFileFormatCatalog.Props;
    linksType: AutomotiveFileFormatCatalog.Links;
    strictProps: AutomotiveFileFormatCatalog.StrictProps;
    requiredProps: 'entityId';
    apiName: 'AutomotiveFileFormatCatalog';
    description: 'A catalog entry describing supported automotive file formats used in manufacturing data exchange.';
    displayName: 'Automotive File Format Catalog';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      usedByProcesses: $ObjectMetadata.Link<ManufacturingProcess, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CatalogedAt'
       */
      catalogedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FormatExtension'
       */
      formatExtension: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FormatName'
       */
      formatName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FormatVersion'
       */
      formatVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDeprecated'
       */
      isDeprecated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AutomotiveFileFormatCatalog';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AutomotiveFileFormatCatalog = {
  type: 'object',
  apiName: 'AutomotiveFileFormatCatalog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AutomotiveFileFormatCatalog',
  },
} satisfies AutomotiveFileFormatCatalog & { internalDoNotUseMetadata: { rid: string } } as AutomotiveFileFormatCatalog;
