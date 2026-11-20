// Criado para cuidar das fotos: envia a imagem e salva ou busca os dados no banco.
// É usado pelo formulário de envio e pela galeria.
import { firebaseApp } from '../firebase';
import { getDataConnect, executeMutation, mutationRef, queryRef, executeQuery } from '@firebase/data-connect';

const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`;

// Envia o arquivo escolhido para o Cloudinary e devolve a URL da imagem.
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

// Salva os dados da foto no banco depois que o upload termina.
export async function createPhoto({ imageUrl, title, description, createdAt }) {
  const dataConnect = getDataConnect(firebaseApp, {
    location: 'southamerica-west1',
    connector: 'example',
    service: 'my-pets',
  });

  const mutation = mutationRef(dataConnect, 'CreatePhoto', {
    imageUrl,
    title,
    description,
    createdAt,
  });

  const result = await executeMutation(mutation);
  return result;
}

// Busca todas as fotos cadastradas para exibir na galeria.
export async function listPhotos() {
  const dataConnect = getDataConnect(firebaseApp, {
    location: 'southamerica-west1',
    connector: 'example',
    service: 'my-pets',
  });

  const query = queryRef(dataConnect, 'ListPhotos');
  const result = await executeQuery(query);
  return result?.data?.photos ?? [];
}
