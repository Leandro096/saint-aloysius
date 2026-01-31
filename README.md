# Saint Aloysius Catholic Parish

![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-16.0.10-black)
![React](https://img.shields.io/badge/React-19.2.0-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6)

Sitio web oficial de la Parroquia Católica Saint Aloysius. Una plataforma moderna y responsive diseñada para conectar a la comunidad parroquial, compartir información sobre misas, eventos, sacramentos y facilitar la comunicación con los feligreses.

## 🌟 Características

- **Diseño Moderno y Responsive**: Interfaz adaptable a todos los dispositivos
- **Sistema de Navegación Intuitivo**: Menú organizado con secciones y subsecciones
- **Información de Misas**: Horarios y detalles de las celebraciones litúrgicas
- **Calendario de Eventos**: Visualización de eventos y actividades parroquiales
- **Noticias y Boletines**: Sistema de publicación de noticias y boletines parroquiales
- **Formularios de Contacto**: Comunicación directa con la parroquia
- **Solicitud de Oración**: Sistema para enviar peticiones de oración
- **Información sobre Sacramentos**: Detalles sobre bautismo, confirmación, matrimonio, etc.
- **Programa RCIA**: Información sobre el Rito de Iniciación Cristiana de Adultos
- **Ministerios y Escuela**: Información sobre las actividades y servicios parroquiales
- **Sistema de Donaciones**: Sección dedicada para contribuciones
- **Galería**: Espacio para fotos y medios de la comunidad
- **Tema Claro/Oscuro**: Soporte para preferencias de visualización

## 🚀 Tecnologías

### Core
- **Next.js 16.0.10** - Framework de React con App Router
- **React 19.2.0** - Biblioteca de interfaz de usuario
- **TypeScript 5.x** - Tipado estático

### Styling
- **Tailwind CSS 4.1.9** - Framework de CSS utility-first (nueva versión v4)
- **@tailwindcss/postcss 4.1.9** - Plugin de PostCSS para Tailwind v4
- **Tailwind Animate 1.0.7** - Animaciones para Tailwind
- **tw-animate-css 1.3.3** - Animaciones CSS adicionales
- **class-variance-authority 0.7.1** - Gestión de variantes de componentes
- **clsx 2.1.1 & tailwind-merge 3.3.1** - Utilidades para clases CSS

### UI Components
- **Radix UI** - Componentes accesibles y sin estilos
  - Accordion, Alert Dialog, Avatar, Checkbox, Dialog, Dropdown Menu
  - Navigation Menu, Popover, Select, Tabs, Toast, y más
- **Iconify** - Iconos modernos

### Forms & Validation
- **React Hook Form 7.60.0** - Gestión de formularios
- **Zod 3.25.76** - Validación de esquemas
- **@hookform/resolvers 3.10.0** - Integración de validadores

### Additional Features
- **date-fns 4.1.0** - Manipulación de fechas
- **embla-carousel-react 8.5.1** - Carruseles
- **recharts 2.15.4** - Gráficos y visualizaciones
- **sonner 1.7.4** - Notificaciones toast
- **next-themes 0.4.6** - Gestión de temas (claro/oscuro)
- **vaul 1.1.2** - Componente drawer/modal
- **cmdk 1.0.4** - Command menu
- **input-otp 1.4.1** - Input de OTP
- **react-resizable-panels 2.1.7** - Paneles redimensionables
- **@vercel/analytics 1.3.1** - Analytics integrado

## 📋 Prerequisitos

- Node.js 18.x o superior
- pnpm 8.x o superior (gestor de paquetes recomendado)

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd saint-aloysius
```

2. **Instalar dependencias**
```bash
pnpm install
```

3. **Configurar variables de entorno**

4. **Iniciar el servidor de desarrollo**
```bash
pnpm run dev
```

## 🎯 Comandos Disponibles

```bash
# Desarrollo - Iniciar servidor de desarrollo
pnpm run dev

# Construcción - Construir para producción
pnpm build

# Producción - Iniciar servidor de producción
pnpm start

# Linting - Verificar código
pnpm lint
```

## 📁 Estructura del Proyecto

```
saint-aloysius/
├── .env                    # Variables de entorno
├── .gitignore              # Archivos ignorados por Git
├── components.json         # Configuración de shadcn/ui
├── next.config.mjs         # Configuración de Next.js
├── package.json            # Dependencias del proyecto
├── postcss.config.mjs      # Configuración de PostCSS
├── tsconfig.json           # Configuración de TypeScript
├── app/                    # App Router de Next.js
│   ├── about/              # Página sobre la parroquia
│   ├── api/                # API Routes
│   │   ├── contact/        # Endpoint de contacto
│   │   └── prayer-request/ # Endpoint de peticiones
│   ├── bulletins/          # Boletines parroquiales
│   ├── calendar/           # Calendario de eventos
│   ├── contact/            # Página de contacto
│   ├── faith/              # Sección de fe y formación
│   │   ├── rcia/           # RCIA
│   │   └── sacraments/     # Sacramentos
│   ├── gallery/            # Galería de fotos
│   ├── giving/             # Donaciones
│   ├── mass-schedule/      # Horarios de misas
│   ├── news/               # Noticias
│   ├── our-parish/         # Información parroquial
│   │   ├── ministries/     # Ministerios
│   │   └── school/         # Escuela
│   ├── resources/          # Recursos
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página de inicio
│   └── globals.css         # Estilos globales
├── components/             # Componentes reutilizables
│   ├── ui/                 # Componentes UI base (shadcn/ui)
│   ├── header.tsx          # Encabezado
│   ├── footer.tsx          # Pie de página
│   ├── hero-section.tsx    # Sección hero
│   ├── contact-form.tsx    # Formulario de contacto
│   └── ...                 # Otros componentes
├── hooks/                  # Custom React hooks
├── lib/                    # Utilidades y helpers
│   ├── utils.ts            # Funciones auxiliares
│   └── mock-data.ts        # Datos de prueba
├── public/                 # Archivos estáticos
│   ├── *.jpg               # Imágenes de la parroquia
│   ├── *.png               # Íconos y logos
│   └── *.svg               # Gráficos vectoriales
└── styles/                 # Estilos adicionales
```

## 🎨 Secciones del Sitio

### Principales
- **Inicio** (`/`) - Página principal con hero, enlaces rápidos, horarios de misas
- **Sobre Nosotros** (`/about`) - Historia y misión de la parroquia
- **Horario de Misas** (`/mass-schedule`) - Horarios detallados de celebraciones

### Fe y Formación
- **Fe** (`/faith`) - Formación para adultos
- **Sacramentos** (`/faith/sacraments`) - Información sobre los sacramentos
- **RCIA** (`/faith/rcia`) - Programa de iniciación cristiana

### Parroquia
- **Nuestra Parroquia** (`/our-parish`) - Personal y organización
- **Ministerios** (`/our-parish/ministries`) - Grupos y servicios
- **Escuela** (`/our-parish/school`) - Escuela parroquial

### Servicios
- **Calendario** (`/calendar`) - Eventos próximos
- **Noticias** (`/news`) - Actualizaciones y anuncios
- **Boletines** (`/bulletins`) - Boletines parroquiales
- **Galería** (`/gallery`) - Fotos de la comunidad
- **Donaciones** (`/giving`) - Contribuciones
- **Contacto** (`/contact`) - Formularios y ubicación
- **Recursos** (`/resources`) - Materiales de fe

## 🔌 API Endpoints

### POST `/api/contact`
Enviar mensaje de contacto
```typescript
{
  name: string
  email: string
  phone?: string
  message: string
}
```

### POST `/api/prayer-request`
Enviar petición de oración
```typescript
{
  name: string
  email?: string
  request: string
}
```

## 🎨 Personalización

### Fuentes
El proyecto utiliza dos familias de fuentes:
- **Inter** - Fuente sans-serif principal
- **Cormorant Garamond** - Fuente serif para títulos y énfasis

### Temas
El sitio soporta tema claro y oscuro automáticamente mediante `next-themes`.

### Colores y Estilos
Los estilos se gestionan mediante Tailwind CSS v4. El proyecto utiliza la nueva configuración de PostCSS con `@tailwindcss/postcss`. Las variables CSS personalizadas se encuentran en [app/globals.css](app/globals.css).

### Componentes UI
El proyecto utiliza **shadcn/ui**, una colección de componentes reutilizables construidos con Radix UI y Tailwind CSS. La configuración está en [components.json](components.json).

## 📱 Responsive Design

El sitio está optimizado para:
- 📱 Móviles (320px - 768px)
- 📱 Tablets (768px - 1024px)
- 💻 Desktop (1024px+)

## 🔒 Consideraciones de Seguridad

- Validación de formularios con Zod
- Sanitización de entradas
- Headers de seguridad configurados en Next.js
- HTTPS recomendado para producción

## 🚀 Deployment

### Vercel (Recomendado)
```bash
# Conectar con Vercel
vercel

# Deploy a producción
vercel --prod
```

### Otros Servicios
El proyecto es compatible con:
- Netlify
- AWS Amplify
- CloudFlare Pages
- Servidor Node.js propio

## 📈 Analytics

El proyecto incluye Vercel Analytics (v1.3.1) integrado. El seguimiento está habilitado automáticamente cuando se despliega en Vercel.

## 🌐 Variables de Entorno

El proyecto utiliza un archivo `.env` para configuración local:

```bash
# Navegador preferido para desarrollo
BROWSER='brave'  # Opciones: 'chrome', 'firefox', 'safari', 'brave', etc.
```

**Nota:** El archivo `.env` está excluido del control de versiones por seguridad.

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es privado y está destinado exclusivamente para la Parroquia Católica Saint Aloysius.

## 📧 Contacto

Saint Aloysius Catholic Parish  
Website: [URL del sitio]  
Email: [email de contacto]

---

**Sirviendo a nuestra comunidad desde 1856** 🙏
