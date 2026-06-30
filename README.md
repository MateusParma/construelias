# Elias — Construção · Remodelação · Canalização

Site single-page (one-page) profissional para a **Elias**, parceiro da **HidroClean**.

## 📂 Estrutura
```
.
├── index.html      # estrutura do site
├── styles.css      # design, gradientes e animações
├── script.js       # scroll reveal, contadores, menu, formulário
└── assets/
    └── logo.png    # ← coloque aqui a logo da Elias
```

## ✅ Já configurado
- **Logo:** `assets/logo.png` (aparece no topo e no rodapé).
- **Contacto:** `+351 925 284 037` (telefone + WhatsApp + botão flutuante).
- **Formulário:** envia o pedido diretamente para o **WhatsApp** do cliente.

## ✏️ Personalizar (opcional)
- As **fotos** são do Unsplash (placeholders) — troque pelos URLs das obras reais da Elias no `index.html`.
- Para mudar o número, procure `351925284037` (links) e `+351 925 284 037` (texto).

## ▶️ Ver localmente
Basta abrir o `index.html` no navegador. Ou servir:
```bash
npx serve .
```

## 🚀 Publicar (grátis)
- **Vercel:** `npx vercel` na pasta do projeto.
- Ou arraste a pasta para o Netlify Drop / GitHub Pages.

## ✨ Inclui
- Hero full-screen com imagem em zoom lento e overlay com a cor da marca
- Animações de entrada ao fazer scroll (reveal) + contadores animados
- 3 serviços (Construção, Remodelação, Canalização) com cards interativos
- Secção Sobre, galeria de projetos com hover, processo em 4 passos
- Secção de **parceria com a HidroClean**
- Formulário de orçamento (abre o email com os dados) + botão flutuante de WhatsApp
- 100% responsivo (telemóvel, tablet, desktop)
