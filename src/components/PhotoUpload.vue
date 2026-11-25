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

<style scoped>
.photo-upload {
  display: flex;
  flex-direction: column;
  gap: var(--ds-spacing-md);
  width: 100%;
  max-width: 360px;
  padding: var(--ds-spacing-lg);
  border: var(--ds-border-width) solid var(--ds-border-color);
  border-radius: var(--ds-radius-md);
  background: var(--ds-secondary);
}

.photo-upload h2 {
  margin: 0;
  font-size: var(--ds-text-h2);
  font-weight: var(--ds-font-bold);
  color: var(--ds-primary);
}

.photo-upload input,
.photo-upload textarea {
  font: inherit;
  font-size: var(--ds-text-p1);
  padding: 12px 16px;
  border: var(--ds-border-width) solid var(--ds-border-color);
  border-radius: var(--ds-radius-md);
  background: var(--ds-secondary);
  color: var(--ds-primary);
}

.photo-upload input:focus,
.photo-upload textarea:focus {
  border-color: var(--ds-primary);
}

.photo-upload button {
  font: inherit;
  font-size: var(--ds-text-p1);
  font-weight: var(--ds-font-light);
  padding: 8px 16px;
  border: none;
  border-radius: var(--ds-radius-md);
  background: var(--ds-primary);
  color: var(--ds-secondary);
  cursor: pointer;
}

.photo-upload button:hover {
  background: var(--ds-dark-700);
}

.photo-upload button:disabled {
  background: var(--ds-dark-400);
  color: var(--ds-secondary);
  cursor: not-allowed;
}

.photo-upload p.success {
  margin: 0;
  color: #16a34a;
  font-size: var(--ds-text-p2);
}
</style>
