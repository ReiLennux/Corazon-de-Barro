# 🎨 Corazón de Barro - Plataforma de Artesanías Mexicanas

<div align="center">

[![React](https://img.shields.io/badge/React-19.1.1-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.14-38B2AC?logo=tailwindcss)](https://tailwindcss.com)
[![Stripe](https://img.shields.io/badge/Stripe-Integration-5469D4?logo=stripe)](https://stripe.com)
[![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-2088FF?logo=github-actions)](https://github.com/features/actions)

**Una plataforma digital moderna para llevar la artesanía mexicana al mundo** 🌍

[Características](#características) • [Tech Stack](#-tech-stack) • [Instalación](#-instalación) • [Estructura](#-estructura-del-proyecto) • [Equipo](#-equipo)

</div>

---

## 📖 Descripción

**Corazón de Barro** es una plataforma de e-commerce diseñada para empoderar a artesanos mexicanos, permitiéndoles comercializar sus productos auténticos a nivel nacional e internacional. El proyecto combina una interfaz moderna y responsiva con un backend robusto, integrando pasarelas de pago seguras, gestión de inventario y análisis de ventas.

Desarrollado bajo metodología **SCRUM** por estudiantes de la **Universidad Tecnológica de Tula-Tepeji**, este proyecto ejemplifica buenas prácticas de desarrollo ágil, arquitectura limpia y DevOps.

---

## ✨ Características

### Para Clientes
- 🛍️ **Catálogo Digital Interactivo** - Explora artesanías con descripciones y contexto cultural
- 🔍 **Filtrado Avanzado** - Encuentra productos por categoría, precio y más
- 🛒 **Carrito de Compras** - Gestión intuitiva de compras
- 💳 **Pagos Seguros** - Integración con Stripe (PCI DSS compliant)
- 📱 **Diseño Responsivo** - Funciona perfectamente en cualquier dispositivo
- 🔐 **Autenticación Segura** - Login con JWT y cifrado de datos

### Para Artesanos
- 📦 **Gestión de Inventario** - Publica y actualiza tus productos
- 📊 **Análisis de Ventas** - Visualiza tu desempeño
- 👥 **Panel de Control** - Gestiona órdenes y envíos

### Para Administradores
- 📈 **Dashboard Analítico** - KPIs, ventas totales, mejores productos
- 📋 **Gestión de Pedidos** - Supervisa todas las transacciones
- 👤 **Control de Usuarios** - Administra artesanos y clientes
- 📊 **Reportes Detallados** - Exporta datos para análisis

---

## 🖼️ Screenshots

### Vista del Catálogo
![Catálogo de Artesanías](./public/screenshots/catalog.png)
*Navegación intuitiva con filtros y búsqueda avanzada*

### Carrito de Compras
![Carrito](./public/screenshots/cart.png)
*Gestión fluida del carrito con información de productos en tiempo real*

### Checkout y Pagos
![Checkout](./public/screenshots/checkout.png)
*Integración segura de Stripe para transacciones confiables*

### Dashboard Administrativo
![Dashboard](./public/screenshots/dashboard.png)
*Análisis de ventas, KPIs y gestión de pedidos*

### Panel de Artesano
![Panel Artesano](./public/screenshots/artisan-panel.png)
*Gestión de inventario y análisis de productos*

---

## 🛠️ Tech Stack

### Frontend
```
├── React 19.1.1         → UI Library
├── Tailwind CSS 4.1.14  → Styling & Design System
├── Vite 7.1.7          → Build Tool & Dev Server
├── React Router 7.9.3  → Client-side Routing
├── Zustand 5.0.8       → State Management
├── React Hook Form     → Form Management
├── Axios               → HTTP Client
└── Stripe JS           → Payment Integration
```

### Backend
- **.NET Core** - Framework moderno y escalable
- **SQL Server** - Base de datos relacional robusta
- **JWT Authentication** - Seguridad de tokens
- **Entity Framework Core** - ORM
- **Azure App Service** - Hosting y escalabilidad

### DevOps & CI/CD
- **GitHub Actions** - Automatización de despliegues
- **Azure DevOps** - Pipelines CI/CD
- **Docker** - Containerización (opcional)

### Herramientas Adicionales
- **ESLint & Prettier** - Code quality
- **Vite Plugin Checker** - Type checking en build
- **Flowbite** - UI Components Library

---

## 🚀 Instalación

### Prerequisitos
- Node.js 20.x o superior
- npm o yarn
- Git

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/tuusuario/corazon-de-barro.git
cd corazon-de-barro

# 2. Instalar dependencias
npm ci

# 3. Configurar variables de entorno
cp .env.example .env
# Edita .env con tus credenciales de Stripe

# 4. Iniciar servidor de desarrollo
npm run dev

# 5. Abrir en el navegador
# http://localhost:5173
```

### Build para Producción

```bash
npm run build    # Genera la carpeta dist/
npm run preview  # Preview local del build
```

---

## 📁 Estructura del Proyecto

```
src/
├── application/
│   ├── App.jsx              # Componente raíz
│   └── routes/
│       └── AppRoutes.jsx    # Definición de rutas
│
├── domain/
│   ├── constants/           # Constantes globales
│   └── usecases/            # Lógica de negocio
│       ├── auth/            # Autenticación
│       ├── cart/            # Carrito
│       ├── dashboard/       # Analytics
│       ├── order/           # Gestión de órdenes
│       └── product/         # Productos
│
├── infrastructure/
│   ├── api/                 # Llamadas HTTP
│   └── repositories/        # Acceso a datos
│       ├── auth/
│       ├── cart/
│       ├── dashboard/
│       ├── order/
│       └── product/
│
├── presentation/
│   ├── MainLayout.jsx       # Layout principal
│   ├── components/          # Componentes reutilizables
│   │   ├── catalog/
│   │   ├── fields/
│   │   └── navigation/
│   ├── hooks/               # Custom Hooks
│   │   ├── useUserRole.js
│   │   ├── Auth/
│   │   ├── Cart/
│   │   └── Dashboard/
│   └── pages/               # Páginas (rutas)
│       ├── Admin/
│       ├── Auth/
│       ├── Cart/
│       ├── Dashboard/
│       └── Products/
│
├── config/
│   └── constants/           # Configuración de app
│
├── index.css               # Estilos globales
└── main.jsx               # Entry point
```

### Arquitectura

La aplicación sigue una **arquitectura en capas** con separación clara de responsabilidades:

1. **Presentation Layer** - Componentes React y páginas
2. **Domain Layer** - Lógica de negocio (use cases)
3. **Infrastructure Layer** - Integración con APIs y servicios
4. **Configuration Layer** - Constantes y variables globales

---

## 🔐 Seguridad

- ✅ **JWT Authentication** - Tokens seguros para sesiones
- ✅ **HTTPS Only** - Comunicación cifrada
- ✅ **PCI DSS Compliant** - Cumplimiento de estándares de pago
- ✅ **CORS Configurado** - Validación de origen de solicitudes
- ✅ **Sanitización de Inputs** - Prevención de XSS
- ✅ **Password Hashing** - Contraseñas cifradas en backend

---

## 📊 Metodología - SCRUM

Este proyecto fue desarrollado usando metodología **SCRUM** con sprints de 1-2 semanas:

| Sprint | Objetivo | Duración |
|--------|----------|----------|
| Sprint 1 | Registro de Usuarios | 27 Sep - 3 Oct |
| Sprint 2 | Autenticación y Login | 4 - 10 Oct |
| Sprint 3 | Catálogo de Productos | 11 - 17 Oct |
| Sprint 4 | Carrito de Compras | 18 - 24 Oct |
| Sprint 5 | Pasarela de Pagos | 25 - 31 Oct |
| Sprint 6 | Envíos y Panel Admin | 1 - 7 Nov |
| Sprint 7 | Reportes y Despliegue | 8 - 14 Nov |
| Sprint 8 | Pruebas Finales | 15 - 21 Nov |

### Roles SCRUM
- **Scrum Master**: Norma Suyuri Gutiérrez Cruz
- **Product Owner**: Carla Verónica Escorcia Lejarza
- **Developers**: Brandon Fuentes Micete, Lenny Derian Reyes Monroy

---

## 🎯 Objetivos del Proyecto

### General
Diseñar, desarrollar e implementar una plataforma web para la comercialización de artesanías mexicanas, aumentando la visibilidad, accesibilidad y oportunidades de venta para artesanos a nivel nacional e internacional.

### Específicos
1. Arquitectura escalable con tecnologías modernas
2. Catálogo digital interactivo con contexto cultural
3. Gestión segura de usuarios y autenticación
4. Integración de pasarela de pagos segura
5. CI/CD automatizado con prácticas DevOps
6. Aplicación de Scrum y GitFlow
7. Disponibilidad en la nube (Azure) con escalabilidad

---

## 📚 Documentación

Documentación completa disponible en:
- Justificación de frameworks (Frontend/Backend)
- Casos de uso y diagramas
- Arquitectura y estructura de datos
- Guías de deployment
- Manuales de usuario

---

## 🚢 Deployment

### Desarrollo
```bash
npm run dev
```

### Staging/QA
- Rama: `release`
- Variables: `.env.qa`
- Deploy automático con GitHub Actions

### Producción
- Rama: `main`
- Variables: `.env.production`
- Hosting: Azure App Service
- CDN: Azure CDN

---

## 🤝 Contribuir

Este es un proyecto académico completado. Para cambios o mejoras, crea un fork y abre un pull request.

### Flujo de trabajo
1. Fork el repositorio
2. Crea una rama: `git checkout -b feature/tu-feature`
3. Commit: `git commit -am 'Agregué nueva feature'`
4. Push: `git push origin feature/tu-feature`
5. Open Pull Request

---

## 👥 Equipo

Desarrollado por estudiantes de la **Universidad Tecnológica de Tula-Tepeji**  
**Carrera**: Tecnologías de la Información  
**Área**: Desarrollo de Software Multiplataforma  
**Grupo**: 10IDGS-G1  
**Profesor**: Juan Carlos Benítez Reyes

| Nombre | Rol | GitHub |
|--------|-----|--------|
| Brandon Fuentes Micete | Developer | [@brandonfu](https://github.com) |
| Carla Verónica Escorcia Lejarza | Product Owner | [@carlaescorcia](https://github.com) |
| Norma Suyuri Gutiérrez Cruz | Scrum Master | [@normagutierrez](https://github.com) |
| Lenny Derian Reyes Monroy | Developer | [@lennyreyes](https://github.com) |

---

## 📄 Licencia

Este proyecto es de propósito educativo y está bajo licencia [MIT](LICENSE).

---

## 📞 Contacto

- 📧 Email: [tu-email@example.com]
- 🔗 LinkedIn: [Tu LinkedIn]
- 🐙 GitHub: [@tuusuario](https://github.com/tuusuario)

---

<div align="center">

**Hecho con ❤️ en México** 🇲🇽

Preservando la cultura artesanal a través de la tecnología

</div>
