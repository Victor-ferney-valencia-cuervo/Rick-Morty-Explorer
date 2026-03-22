# 🌀 Rick & Morty Explorer

> Una aplicación web completa que consume todos los endpoints de la [Rick and Morty API](https://rickandmortyapi.com/), construida con el stack moderno de React 19 + TypeScript 5 strict.

![Rick & Morty Explorer](https://rickandmortyapi.com/api/character/avatar/1.jpeg)

---

## 🚀 Inicio rápido

```bash
pnpm install
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`.

---

## 🗺️ Mapa de rutas

```
/                          → Home — estadísticas + accesos directos
├── /characters            → Listado de personajes con filtros
│   └── /characters/:id   → Detalle de un personaje
├── /locations             → Listado de locaciones con filtros
│   └── /locations/:id    → Detalle de una locación
└── /episodes              → Listado de episodios con filtros
    └── /episodes/:id     → Detalle de un episodio
```

Todos los filtros y la paginación se persisten en la URL via **nuqs**, haciendo los estados compartibles y navegables con el botón atrás del navegador.

---

## 🛠️ Stack técnico

| Tecnología | Versión | Uso |
|---|---|---|
| **React** | 19 | UI framework |
| **TypeScript** | 5 strict | Tipado estático |
| **Zod** | 3 | Validación de datos de la API |
| **TanStack Query** | v5 | Data fetching, caché, estados |
| **TanStack Router** | v1 | Routing con type-safety |
| **Tailwind CSS** | 3 | Estilos utility-first |
| **nuqs** | 2 | Estado de filtros en URL |
| **Framer Motion** | 11 | Animaciones |
| **Vite** | 6 | Build tool |

---

## 🏛️ Decisiones arquitectónicas

### Clean Architecture en capas

Todo el flujo de datos sigue una cadena unidireccional:

```
API → Service → TanStack Query Hook → Componente
```

**Nunca** se llama a `fetch` directamente desde un componente. Esto garantiza:
- Separación clara de responsabilidades
- Lógica de negocio testeable independientemente de la UI
- Fácil sustitución del servicio externo (mock, otro proveedor)

### Atomic Design

El directorio `design-system/` está organizado por niveles de abstracción:

```
atoms/       → Button, Badge, Input, Select, Skeleton, PortalIcon
molecules/   → ErrorState, EmptyState, Pagination, ThemeToggle
organisms/   → Navbar
templates/   → PageLayout
```

Cada nivel solo puede importar del nivel inferior, nunca del superior.

### Feature modules

Cada recurso de la API tiene su propio módulo autónomo en `features/`:

```
features/
├── characters/
│   ├── schemas/     ← Zod: validación en frontera con la API
│   ├── services/    ← Capa de acceso a datos
│   ├── hooks/       ← TanStack Query: caché y estados reactivos
│   └── components/  ← UI específica del recurso
├── locations/
└── episodes/
```

### Validación con Zod

Cada respuesta de la API pasa por su schema Zod antes de entrar al estado de la aplicación. Si la API devuelve datos inesperados, Zod lanzará un error claro y controlado, nunca un crash silencioso.

### Filtros en URL con nuqs

Los filtros de búsqueda se almacenan en los query params de la URL (`?name=rick&status=Alive&page=2`). Esto ofrece:
- **Persistencia**: el usuario puede recargar sin perder su búsqueda
- **Compartibilidad**: se puede copiar y pegar la URL con el estado exacto
- **Navegación**: el botón atrás del navegador funciona como se espera

### Tema dark/light

El sistema de temas usa **CSS custom properties** (tokens) en lugar de clases hardcodeadas de Tailwind. El tema se cambia añadiendo/quitando la clase `.light` en `<html>`, y la transición está animada via `transition: all 300ms ease` en `*`. El tema se persiste en `localStorage`.

### Zero prop drilling

El único estado global (el tema) se comparte via Context (`ThemeContext`). Todos los demás estados son locales al componente o administrados por TanStack Query.

---

## 📡 Cobertura de la API

| Recurso | Endpoints | Filtros |
|---|---|---|
| Characters | `/character`, `/character/:id`, `/character/[ids]` | name, status, species, type, gender |
| Locations | `/location`, `/location/:id`, `/location/[ids]` | name, type, dimension |
| Episodes | `/episode`, `/episode/:id`, `/episode/[ids]` | name, episode |

---

## ✨ Características UI/UX

- **Dark mode por defecto** con light mode opcional — sistema de tokens CSS
- **Skeletons** que replican el layout real de cada card/listado
- **Estados de error** con mensaje claro y botón de reintento
- **Animaciones de entrada** con stagger en listas (delay escalonado por índice)
- **Accesibilidad**: `aria-label`, `aria-live`, `role="list"`, navegación por teclado, `focus-visible`
- **Responsiva mobile-first**: una columna en móvil hasta 4 columnas en desktop
- **Página 404** temática con portal animado

---

## 📁 Estructura del proyecto

```
src/
├── design-system/
│   ├── atoms/          → Componentes primitivos
│   ├── molecules/      → Composiciones simples
│   ├── organisms/      → Navbar
│   └── templates/      → PageLayout
├── features/
│   ├── characters/
│   ├── locations/
│   └── episodes/
├── shared/
│   ├── types/          → Tipos compartidos (PaginationInfo)
│   └── utils/          → api-client, helpers
├── store/              → ThemeContext
└── routes/             → Definición de rutas (TanStack Router)
```

---

## 📜 Scripts disponibles

```bash
pnpm dev        # Servidor de desarrollo con HMR
pnpm build      # Build de producción (tsc + vite)
pnpm preview    # Preview del build de producción
pnpm lint       # ESLint con typescript-eslint strict
```
