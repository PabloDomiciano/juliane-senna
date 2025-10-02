# Juliane Senna Decorações - Next.js App

Este projeto foi convertido de HTML/CSS/JavaScript puro para Next.js com App Router.

## 🚀 Tecnologias Utilizadas

- **Next.js 14** - Framework React com App Router
- **React 18** - Biblioteca principal
- **Font Awesome** - Ícones
- **Google Fonts** - Tipografia (Montserrat + Playfair Display)
- **Google Drive API** - Integração para portfólio

## 📁 Estrutura do Projeto

```
app/                    # Next.js App Router
├── layout.js          # Layout principal
├── page.js            # Página inicial
├── about/page.js      # Página sobre
├── services/page.js   # Página serviços
├── projects/page.js   # Página portfólio
├── contact/page.js    # Página contato
└── globals.css        # Estilos globais

src/
├── components/         # Componentes reutilizáveis
│   ├── Header.jsx     # Cabeçalho com navegação
│   ├── Footer.jsx     # Rodapé
│   └── TestimonialSlider.jsx  # Slider de depoimentos
├── pages/             # Componentes de página
│   ├── Home.jsx       # Página inicial
│   ├── About.jsx      # Sobre nós
│   ├── Services.jsx   # Serviços
│   ├── Projects.jsx   # Portfólio (com Google Drive)
│   └── Contact.jsx    # Contato
├── hooks/             # Hooks personalizados
│   └── useDriveImages.js  # Hook para Google Drive
└── assets/            # Recursos estáticos
    ├── css/
    ├── img/           # Imagens
    └── js/            # Scripts (não utilizados)
```

## 🎯 Funcionalidades

### ✅ Convertidas para Next.js:
- **Navegação** - Next.js App Router com roteamento otimizado
- **Menu Mobile** - Estado gerenciado com useState (Client Component)
- **Formulário de Contato** - Gerenciamento de estado com React
- **Slider de Depoimentos** - Componente React com autoplay
- **Portfólio** - Integração com Google Drive via hook personalizado
- **Responsividade** - CSS mantido e otimizado
- **SEO** - Metadata otimizada para cada página

### 🔧 Melhorias Implementadas:
- **App Router** - Roteamento moderno do Next.js 14
- **Server/Client Components** - Separação otimizada de componentes
- **Variáveis de Ambiente** - Chaves do Google Drive em .env.local
- **Hooks Personalizados** - Lógica de negócio separada (useDriveImages)
- **Performance** - Lazy loading de imagens e otimizações do Next.js
- **Manutenibilidade** - Código mais organizado e escalável

## 🚀 Como Executar

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Configurar chaves do Google Drive:**
   ```bash
   # Editar o arquivo config.js com suas chaves do Google Drive
   # ou criar .env.local com as variáveis NEXT_PUBLIC_*
   ```

3. **Executar em modo desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Build para produção:**
   ```bash
   npm run build
   ```

5. **Executar build de produção:**
   ```bash
   npm run start
   ```

## 📱 Páginas Disponíveis

- `/` - Página inicial
- `/about` - Sobre a empresa
- `/services` - Serviços oferecidos
- `/projects` - Portfólio (integração Google Drive)
- `/contact` - Formulário de contato

## 🔗 Integrações

### Google Drive API
- **Hook:** `useDriveImages`
- **Funcionalidade:** Carrega imagens automaticamente das pastas do Google Drive
- **Categorias:** Pegue e Monte, Decoração Padrão, Decoração Exclusiva
- **Filtros:** Sistema de filtros por categoria

### WhatsApp
- **Formulário de Contato:** Redireciona para WhatsApp com mensagem pré-formatada
- **Links Sociais:** Botões diretos para WhatsApp e Instagram

## 🎨 Design

- **Cores:** Paleta vibrante com gradientes
- **Tipografia:** Montserrat (corpo) + Playfair Display (títulos)
- **Responsivo:** Mobile-first design
- **Animações:** Transições suaves e efeitos hover

## 📝 Notas de Conversão

### Arquivos Originais Mantidos:
- `assets/css/styles.css` - Copiado para `src/assets/css/`
- `assets/img/*` - Imagens copiadas para `src/assets/img/`
- Estrutura de pastas `pages/` convertida para componentes React

### Arquivos Removidos:
- `index.html` original (substituído pelo do Vite)
- `pages/*.html` (convertidos para componentes React)
- `assets/js/*.js` (funcionalidades convertidas para React hooks)

### Melhorias de Performance:
- Lazy loading de imagens
- Componentes otimizados
- Estado gerenciado eficientemente
- Build otimizado com Vite

## 🔧 Configuração do Google Drive

Para usar a integração com Google Drive, configure as chaves no arquivo `config.js`:

```javascript
export const GOOGLE_DRIVE_CONFIG = {
  API_KEY: "sua_api_key_aqui",
  FOLDERS: {
    monte: "seu_folder_id_monte",
    padrao: "seu_folder_id_padrao", 
    exclusiva: "seu_folder_id_exclusiva",
  }
}
```

As configurações são automaticamente carregadas pelo hook `useDriveImages.js`.

**Alternativa:** Você também pode usar variáveis de ambiente no arquivo `.env.local`:
```bash
NEXT_PUBLIC_GOOGLE_DRIVE_API_KEY=sua_api_key_aqui
NEXT_PUBLIC_DRIVE_FOLDER_MONTE=seu_folder_id_monte
NEXT_PUBLIC_DRIVE_FOLDER_PADRAO=seu_folder_id_padrao
NEXT_PUBLIC_DRIVE_FOLDER_EXCLUSIVA=seu_folder_id_exclusiva
```

## 📄 Licença

© 2025 Juliane Senna Decorações. Todos os direitos reservados.

