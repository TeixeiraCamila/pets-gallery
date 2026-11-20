# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createPhoto, deletePhoto, listPhotos } from '@dataconnect/generated';


// Operation CreatePhoto:  For variables, look at type CreatePhotoVars in ../index.d.ts
const { data } = await CreatePhoto(dataConnect, createPhotoVars);

// Operation DeletePhoto:  For variables, look at type DeletePhotoVars in ../index.d.ts
const { data } = await DeletePhoto(dataConnect, deletePhotoVars);

// Operation ListPhotos: 
const { data } = await ListPhotos(dataConnect);


```