# ✅ Requisitos — Galeria de Fotos com Firebase

> Requisitos funcionais e não funcionais do módulo de galeria.

## 1. Requisitos Funcionais

### RF-01 — Autenticação
- Permitir usuário cadastrar/login com **Email/Senha**
- Manter sessão persistida (localStorage via Firebase Auth)
- Encerrar sessão (logout)

### RF-02 — Upload de fotos
- Permitir seleção de imagem(s) do dispositivo
- Fazer upload para o Firebase Storage
- Salvar metadados no Firestore (storagePath, url, timestamps, dono)

### RF-03 — Exibição da galeria
- Exibir grid responsivo com as fotos do usuário
- Carregar em tempo real via snapshot do Firestore
- Estados: loading e empty state

### RF-04 — Visualização
- Clique abre lightbox com a foto em tamanho grande


### RF-05 — Exclusão
- Excluir foto do Storage e do Firestore (somente o dono)

### RF-06 — Filtros/Otimização (opcional)
- Ordenar fotos por data de criação


## 2. Requisitos Não Funcionais

### RNF-01 — Performance
- Lazy loading de imagens (`loading="lazy"` / IntersectionObserver)
- Cache de imagens no cliente
- Limitar quantidade de fotos por consulta, se necessário

### RNF-02 — Segurança
- Regras de segurança do Firestore: somente o dono autenticado pode ler/escrever
- Regras de segurança do Storage: somente o dono autenticado pode ler/escrever

### RNF-03 — Experiência
- Feedback visual durante o upload (progresso)
- Responsividade (mobile-first)
- Acessibilidade: teclado, foco no lightbox, aria-labels

### RNF-04 — Manutenção
- Variáveis de ambiente para Firebase config (`.env`)
- Build otimizado

---

**Próximo documento:** [03 — Componentes](03-componentes.md)
**Voltar ao índice:** `docs/README.md`
