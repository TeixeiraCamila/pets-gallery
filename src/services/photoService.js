// Envia imagens ao Cloudinary e lê ou grava metadados no Data Connect.
import { firebaseApp } from '../firebase';
import { getDataConnect, executeMutation, mutationRef, queryRef, executeQuery } from '@firebase/data-connect';

const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`;

// Cria o cliente Data Connect das operações de foto.
function getDataConnectClient() {
  return getDataConnect(firebaseApp, {
    location: 'southamerica-west1',
    connector: 'example',
    service: 'my-pets',
  });
}

// Envia o arquivo ao Cloudinary e devolve a URL.
export async function uploadPhotoToCloudinary(file) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);
  formData.append('folder', import.meta.env.VITE_CLOUDINARY_FOLDER);

  const response = await fetch(CLOUDINARY_UPLOAD_URL, {
    method: 'POST',
    body: formData,
  });

  const data = await response.json();
  if (!data?.secure_url) {
    throw new Error('Falha no upload da imagem.');
  }
  return data.secure_url;
}

// Grava os metadados depois do upload.
export async function createPhoto({ imageUrl, title, description, createdAt }) {
  const dataConnect = getDataConnectClient();

  const mutation = mutationRef(dataConnect, 'CreatePhoto', {
    imageUrl,
    title,
    description,
    createdAt,
  });

  const result = await executeMutation(mutation);
  return result;
}

// Busca as fotos da galeria.
export async function listPhotos() {
  const dataConnect = getDataConnectClient();

  const query = queryRef(dataConnect, 'ListPhotos');
  const result = await executeQuery(query);
  return result?.data?.photos ?? [];
}

// Localiza uma foto pelo id na lista.
export async function getPhotoById(id) {
  const photos = await listPhotos();
  return photos.find((photo) => photo.id === id) ?? null;
}

// Exclui uma foto com a sessão do administrador.
export async function deletePhoto(id) {
  const dataConnect = getDataConnectClient();
  const mutation = mutationRef(dataConnect, 'DeletePhoto', {
    key: { id },
  });
  return executeMutation(mutation);
}
