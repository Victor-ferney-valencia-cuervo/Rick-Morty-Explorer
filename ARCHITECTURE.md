# Architecture — Rick & Morty Explorer

## Flujo de datos (Clean Architecture)

```mermaid
flowchart TD
    subgraph Browser
        URL["🔗 URL / Query Params\n(nuqs)"]
        UI["⚛️ React Component"]
        CTX["🎨 ThemeContext\n(dark/light)"]
    end

    subgraph TanStack_Query["TanStack Query v5"]
        HOOK["Custom Hook\nuseCharacters / useLocations / useEpisodes"]
        CACHE["Query Cache\n(5min stale time)"]
    end

    subgraph Clean_Architecture["Clean Architecture"]
        SERVICE["Service Layer\ncharacterService / locationService / episodeService"]
        ZOD["Zod Schema\nValidation boundary"]
        CLIENT["API Client\napiFetch()"]
    end

    subgraph External["External"]
        API["🌐 Rick & Morty API\nrickandmortyapi.com"]
    end

    URL -->|"parseAsString / parseAsInteger"| UI
    UI -->|"filters object"| HOOK
    HOOK <-->|"queryKey + queryFn"| CACHE
    HOOK -->|"calls service"| SERVICE
    SERVICE -->|"raw fetch"| CLIENT
    CLIENT -->|"HTTP GET"| API
    API -->|"JSON response"| CLIENT
    CLIENT -->|"unknown data"| ZOD
    ZOD -->|"typed & validated"| SERVICE
    SERVICE -->|"typed result"| HOOK
    HOOK -->|"data / isLoading / isError"| UI
    CTX -->|"theme class on html"| UI
```

---

## Arquitectura de módulos

```mermaid
graph LR
    subgraph Routes["📍 Routes (TanStack Router)"]
        R1["/characters"]
        R2["/characters/:id"]
        R3["/locations"]
        R4["/locations/:id"]
        R5["/episodes"]
        R6["/episodes/:id"]
        R7["/"]
        R8["/* (404)"]
    end

    subgraph DS["🎨 Design System (Atomic)"]
        A["Atoms\nButton · Badge · Input\nSelect · Skeleton · PortalIcon"]
        M["Molecules\nPagination · ErrorState\nEmptyState · ThemeToggle"]
        O["Organisms\nNavbar"]
        T["Templates\nPageLayout"]
        A --> M --> O --> T
    end

    subgraph Features["🧩 Features"]
        subgraph CHAR["characters/"]
            CS[schema]
            CSv[service]
            CH[hook]
            CC[components]
            CS --> CSv --> CH --> CC
        end
        subgraph LOC["locations/"]
            LS[schema]
            LSv[service]
            LH[hook]
            LC[components]
            LS --> LSv --> LH --> LC
        end
        subgraph EP["episodes/"]
            ES[schema]
            ESv[service]
            EH[hook]
            EC[components]
            ES --> ESv --> EH --> EC
        end
    end

    subgraph Shared["🔧 Shared"]
        UTIL["utils/\napi-client · helpers"]
        TYPES["types/\nPaginationInfo"]
        STORE["store/\nThemeContext"]
    end

    Routes --> DS
    Routes --> Features
    Features --> DS
    Features --> Shared
    DS --> Shared
```

---

## Árbol de componentes — Characters page

```mermaid
graph TD
    PageLayout --> Navbar
    PageLayout --> CharactersPage

    CharactersPage -->|"useCharacterFilters()"| nuqs["nuqs\nURL state"]
    CharactersPage --> CharacterFiltersPanel
    CharactersPage --> CharacterGrid

    CharacterFiltersPanel --> Input
    CharacterFiltersPanel --> Select
    CharacterFiltersPanel --> Button

    CharacterGrid -->|"useCharacters(filters)"| TQ["TanStack Query\ncharacterKeys.list(filters)"]
    TQ --> characterService
    characterService --> apiFetch
    apiFetch --> ZodSchema["CharactersResponseSchema\n(Zod parse)"]

    CharacterGrid --> CharacterCard
    CharacterGrid --> Pagination
    CharacterGrid --> CardSkeleton
    CharacterGrid --> ErrorState
    CharacterGrid --> EmptyState

    CharacterCard --> Badge
    CharacterCard --> StatusDot
```

---

## Gestión de estado

```mermaid
stateDiagram-v2
    [*] --> Idle

    Idle --> Loading : user changes filter / page
    Loading --> Success : data fetched & Zod validated
    Loading --> Error : network error / 404 / Zod fail
    Success --> Loading : staleTime expires or refetch
    Error --> Loading : user clicks retry
    Success --> Idle : component unmounts (cache preserved)

    state Success {
        [*] --> Rendering
        Rendering --> Paginating : user clicks page
        Paginating --> Rendering
    }
```

---

## Estrategia de caché (TanStack Query)

```mermaid
flowchart LR
    REQ["New request\nwith filters"] --> HIT{Cache hit?}
    HIT -->|"Yes + fresh\n(< 5min)"| CACHED["Return cached data\n⚡ instant"]
    HIT -->|"Yes + stale"| BG["Return stale data\n+ refetch in background"]
    HIT -->|"No"| FETCH["Fetch from API\n→ Zod parse → cache"]
    BG --> UPDATE["Update UI when\nnew data arrives"]
    FETCH --> CACHE_STORE["Store in cache\nwith queryKey"]
```

---

## Flujo de temas

```mermaid
sequenceDiagram
    participant U as User
    participant TT as ThemeToggle
    participant TC as ThemeContext
    participant DOM as document.html
    participant LS as localStorage
    participant CSS as CSS Variables

    U->>TT: Click toggle
    TT->>TC: toggleTheme()
    TC->>TC: setTheme('light' | 'dark')
    TC->>DOM: classList.add/remove('light')
    TC->>LS: setItem('rm-theme', theme)
    DOM->>CSS: :root / .light vars resolve
    CSS->>U: Animated theme transition (300ms)
```
