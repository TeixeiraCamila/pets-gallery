# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListPhotos*](#listphotos)
- [**Mutations**](#mutations)
  - [*CreatePhoto*](#createphoto)
  - [*DeletePhoto*](#deletephoto)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListPhotos
You can execute the `ListPhotos` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listPhotos(options?: ExecuteQueryOptions): QueryPromise<ListPhotosData, undefined>;

interface ListPhotosRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListPhotosData, undefined>;
}
export const listPhotosRef: ListPhotosRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listPhotos(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListPhotosData, undefined>;

interface ListPhotosRef {
  ...
  (dc: DataConnect): QueryRef<ListPhotosData, undefined>;
}
export const listPhotosRef: ListPhotosRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listPhotosRef:
```typescript
const name = listPhotosRef.operationName;
console.log(name);
```

### Variables
The `ListPhotos` query has no variables.
### Return Type
Recall that executing the `ListPhotos` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListPhotosData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListPhotosData {
  photos: ({
    id: UUIDString;
    imageUrl: string;
    title: string;
    description?: string | null;
    createdAt: TimestampString;
  } & Photo_Key)[];
}
```
### Using `ListPhotos`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listPhotos } from '@dataconnect/generated';


// Call the `listPhotos()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listPhotos();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listPhotos(dataConnect);

console.log(data.photos);

// Or, you can use the `Promise` API.
listPhotos().then((response) => {
  const data = response.data;
  console.log(data.photos);
});
```

### Using `ListPhotos`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listPhotosRef } from '@dataconnect/generated';


// Call the `listPhotosRef()` function to get a reference to the query.
const ref = listPhotosRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listPhotosRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.photos);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.photos);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreatePhoto
You can execute the `CreatePhoto` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createPhoto(vars: CreatePhotoVariables): MutationPromise<CreatePhotoData, CreatePhotoVariables>;

interface CreatePhotoRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreatePhotoVariables): MutationRef<CreatePhotoData, CreatePhotoVariables>;
}
export const createPhotoRef: CreatePhotoRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createPhoto(dc: DataConnect, vars: CreatePhotoVariables): MutationPromise<CreatePhotoData, CreatePhotoVariables>;

interface CreatePhotoRef {
  ...
  (dc: DataConnect, vars: CreatePhotoVariables): MutationRef<CreatePhotoData, CreatePhotoVariables>;
}
export const createPhotoRef: CreatePhotoRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createPhotoRef:
```typescript
const name = createPhotoRef.operationName;
console.log(name);
```

### Variables
The `CreatePhoto` mutation requires an argument of type `CreatePhotoVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreatePhotoVariables {
  imageUrl: string;
  title: string;
  description?: string | null;
  createdAt: TimestampString;
}
```
### Return Type
Recall that executing the `CreatePhoto` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreatePhotoData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreatePhotoData {
  photo_insert: Photo_Key;
}
```
### Using `CreatePhoto`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createPhoto, CreatePhotoVariables } from '@dataconnect/generated';

// The `CreatePhoto` mutation requires an argument of type `CreatePhotoVariables`:
const createPhotoVars: CreatePhotoVariables = {
  imageUrl: ..., 
  title: ..., 
  description: ..., // optional
  createdAt: ..., 
};

// Call the `createPhoto()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createPhoto(createPhotoVars);
// Variables can be defined inline as well.
const { data } = await createPhoto({ imageUrl: ..., title: ..., description: ..., createdAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createPhoto(dataConnect, createPhotoVars);

console.log(data.photo_insert);

// Or, you can use the `Promise` API.
createPhoto(createPhotoVars).then((response) => {
  const data = response.data;
  console.log(data.photo_insert);
});
```

### Using `CreatePhoto`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createPhotoRef, CreatePhotoVariables } from '@dataconnect/generated';

// The `CreatePhoto` mutation requires an argument of type `CreatePhotoVariables`:
const createPhotoVars: CreatePhotoVariables = {
  imageUrl: ..., 
  title: ..., 
  description: ..., // optional
  createdAt: ..., 
};

// Call the `createPhotoRef()` function to get a reference to the mutation.
const ref = createPhotoRef(createPhotoVars);
// Variables can be defined inline as well.
const ref = createPhotoRef({ imageUrl: ..., title: ..., description: ..., createdAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createPhotoRef(dataConnect, createPhotoVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.photo_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.photo_insert);
});
```

## DeletePhoto
You can execute the `DeletePhoto` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deletePhoto(vars: DeletePhotoVariables): MutationPromise<DeletePhotoData, DeletePhotoVariables>;

interface DeletePhotoRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeletePhotoVariables): MutationRef<DeletePhotoData, DeletePhotoVariables>;
}
export const deletePhotoRef: DeletePhotoRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deletePhoto(dc: DataConnect, vars: DeletePhotoVariables): MutationPromise<DeletePhotoData, DeletePhotoVariables>;

interface DeletePhotoRef {
  ...
  (dc: DataConnect, vars: DeletePhotoVariables): MutationRef<DeletePhotoData, DeletePhotoVariables>;
}
export const deletePhotoRef: DeletePhotoRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deletePhotoRef:
```typescript
const name = deletePhotoRef.operationName;
console.log(name);
```

### Variables
The `DeletePhoto` mutation requires an argument of type `DeletePhotoVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeletePhotoVariables {
  key: Photo_Key;
}
```
### Return Type
Recall that executing the `DeletePhoto` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeletePhotoData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeletePhotoData {
  photo_delete?: Photo_Key | null;
}
```
### Using `DeletePhoto`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deletePhoto, DeletePhotoVariables } from '@dataconnect/generated';

// The `DeletePhoto` mutation requires an argument of type `DeletePhotoVariables`:
const deletePhotoVars: DeletePhotoVariables = {
  key: ..., 
};

// Call the `deletePhoto()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deletePhoto(deletePhotoVars);
// Variables can be defined inline as well.
const { data } = await deletePhoto({ key: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deletePhoto(dataConnect, deletePhotoVars);

console.log(data.photo_delete);

// Or, you can use the `Promise` API.
deletePhoto(deletePhotoVars).then((response) => {
  const data = response.data;
  console.log(data.photo_delete);
});
```

### Using `DeletePhoto`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deletePhotoRef, DeletePhotoVariables } from '@dataconnect/generated';

// The `DeletePhoto` mutation requires an argument of type `DeletePhotoVariables`:
const deletePhotoVars: DeletePhotoVariables = {
  key: ..., 
};

// Call the `deletePhotoRef()` function to get a reference to the mutation.
const ref = deletePhotoRef(deletePhotoVars);
// Variables can be defined inline as well.
const ref = deletePhotoRef({ key: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deletePhotoRef(dataConnect, deletePhotoVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.photo_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.photo_delete);
});
```

