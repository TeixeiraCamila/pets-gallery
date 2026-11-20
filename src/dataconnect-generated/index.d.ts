import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreatePhotoData {
  photo_insert: Photo_Key;
}

export interface CreatePhotoVariables {
  imageUrl: string;
  title: string;
  description?: string | null;
  createdAt: TimestampString;
}

export interface DeletePhotoData {
  photo_delete?: Photo_Key | null;
}

export interface DeletePhotoVariables {
  key: Photo_Key;
}

export interface ListPhotosData {
  photos: ({
    id: UUIDString;
    imageUrl: string;
    title: string;
    description?: string | null;
    createdAt: TimestampString;
  } & Photo_Key)[];
}

export interface Photo_Key {
  id: UUIDString;
  __typename?: 'Photo_Key';
}

interface CreatePhotoRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreatePhotoVariables): MutationRef<CreatePhotoData, CreatePhotoVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreatePhotoVariables): MutationRef<CreatePhotoData, CreatePhotoVariables>;
  operationName: string;
}
export const createPhotoRef: CreatePhotoRef;

export function createPhoto(vars: CreatePhotoVariables): MutationPromise<CreatePhotoData, CreatePhotoVariables>;
export function createPhoto(dc: DataConnect, vars: CreatePhotoVariables): MutationPromise<CreatePhotoData, CreatePhotoVariables>;

interface DeletePhotoRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeletePhotoVariables): MutationRef<DeletePhotoData, DeletePhotoVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeletePhotoVariables): MutationRef<DeletePhotoData, DeletePhotoVariables>;
  operationName: string;
}
export const deletePhotoRef: DeletePhotoRef;

export function deletePhoto(vars: DeletePhotoVariables): MutationPromise<DeletePhotoData, DeletePhotoVariables>;
export function deletePhoto(dc: DataConnect, vars: DeletePhotoVariables): MutationPromise<DeletePhotoData, DeletePhotoVariables>;

interface ListPhotosRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListPhotosData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListPhotosData, undefined>;
  operationName: string;
}
export const listPhotosRef: ListPhotosRef;

export function listPhotos(options?: ExecuteQueryOptions): QueryPromise<ListPhotosData, undefined>;
export function listPhotos(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListPhotosData, undefined>;

