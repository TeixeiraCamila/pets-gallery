<!-- Criado para enviar a imagem e salvar os dados da nova foto. -->
<script setup>
import { ref } from 'vue';
import { createPhoto, uploadPhotoToCloudinary } from '../services/photoService';

const emit = defineEmits(['success']);

const file = ref(null);
const title = ref('');
const description = ref('');
const error = ref('');
const loading = ref(false);
const success = ref(false);

// Guarda o arquivo escolhido pelo usuário.
function onFileChange(event) {
  file.value = event.target.files?.[0] ?? null;
}

// Envia a imagem e os dados do formulário, avisando sucesso ou erro.
async function handleSubmit() {
  error.value = '';
  success.value = false;

  if (!file.value || !title.value) {
    error.value = 'Escolha uma foto e informe o título.';
    return;
  }

  loading.value = true;
  try {
    const imageUrl = await uploadPhotoToCloudinary(file.value);
    await createPhoto({
      imageUrl,
      title: title.value,
      description: description.value,
      createdAt: new Date().toISOString(),
    });
    success.value = true;
    emit('success');
    file.value = null;
    title.value = '';
    description.value = '';
  } catch (e) {
    error.value = e?.message || 'Falha ao cadastrar a foto.';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <form class='photo-upload' @submit.prevent='handleSubmit'>
    <h2>Adicionar foto</h2>
    <input type='file' accept='image/*' @change='onFileChange' required />
    <input v-model='title' type='text' placeholder='Título' required />
    <textarea v-model='description' placeholder='Descrição (opcional)'></textarea>
    <p v-if='error' class='error'>{{ error }}</p>
    <p v-if='success'>Foto cadastrada com sucesso!</p>
    <button type='submit' :disabled='loading'>Cadastrar foto</button>
  </form>
</template>
