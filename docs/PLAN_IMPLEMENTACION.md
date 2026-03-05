# 🚀 Plan de Implementación - Gestor ICE (8 Tareas)

**Proyecto:** Gestor ICE - React TypeScript  
**Duración Total Estimada:** 20 horas  
**Metodología:** Descarga de tareas independientes con validación por steps

---

## 📋 ÍNDICE DE TAREAS

| # | Tarea | Duración | Dependencias |
|---|-------|----------|--------------|
| 1 | Setup Inicial & Configuración | 2h | - |
| 2 | Tipos TypeScript y Context API | 3h | Task 1 |
| 3 | Componentes Common (UI Base) | 4h | Task 1 |
| 4 | Layouts y Componentes Base | 3h | Task 1, 3 |
| 5 | Dashboard y Componentes | 3h | Task 2, 3, 4 |
| 6 | Formulario CRUD y Validaciones | 3h | Task 2, 3, 4 |
| 7 | Listado con Filtros y Reportes | 2h | Task 2, 3, 4, 5 |
| 8 | Integración, Testing y Deploy | 2h | Task 5, 6, 7 |

---

## TASK 1: Setup Inicial & Configuración

### 📌 Objetivos
- Crear estructura base con Vite
- Instalar dependencias mínimas
- Configurar TypeScript
- Configurar CSS Modules

### 📂 Archivos a Crear

```
src/
├── index.tsx
├── App.tsx
├── App.module.css
├── styles/
│   ├── globals.css
│   ├── variables.css
│   └── reset.css
├── utils/
│   └── constants.ts
├── types/
│   └── index.ts
└── components/
    └── (estructura base - carpetas vacías)
```

### 💻 Subtareas

**1.1 Inicializar Vite project**
```bash
npm create vite@latest . -- --template react-ts
npm install
```

**1.2 package.json - Dependencias mínimas**
```json
{
  "name": "gestor-ice",
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext .ts,.tsx"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.0.0",
    "typescript": "^5.0.0",
    "vite": "^5.0.0"
  }
}
```

**1.3 vite.config.ts**
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
```

**1.4 tsconfig.json**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "resolveJsonModule": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

**1.5 src/styles/variables.css**
```css
:root {
  /* Colores Primarios */
  --color-primary: #2563eb;
  --color-primary-light: #3b82f6;
  --color-primary-dark: #1e40af;
  
  /* Colores de Estado */
  --color-success: #16a34a;
  --color-warning: #ea580c;
  --color-danger: #dc2626;
  --color-info: #0284c7;
  
  /* Colores Gray */
  --color-gray-50: #f9fafb;
  --color-gray-100: #f3f4f6;
  --color-gray-200: #e5e7eb;
  --color-gray-300: #d1d5db;
  --color-gray-400: #9ca3af;
  --color-gray-500: #6b7280;
  --color-gray-600: #4b5563;
  --color-gray-700: #374151;
  --color-gray-800: #1f2937;
  --color-gray-900: #111827;
  
  /* Espaciado */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  --spacing-2xl: 3rem;
  
  /* Bordes */
  --border-radius-sm: 0.5rem;
  --border-radius-md: 0.75rem;
  --border-radius-lg: 1rem;
  
  /* Sombras */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px 1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px 3px rgba(0, 0, 0, 0.1);
  
  /* Font */
  --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
}
```

**1.6 src/styles/globals.css**
```css
@import './reset.css';
@import './variables.css';

body {
  font-family: var(--font-family);
  font-size: var(--font-size-base);
  color: var(--color-gray-900);
  background-color: var(--color-gray-50);
  line-height: 1.5;
}

main {
  max-width: 1400px;
  margin: 0 auto;
}

button {
  cursor: pointer;
  border: none;
  background: none;
  font-size: inherit;
  font-family: inherit;
}

input, select, textarea {
  font-family: inherit;
  font-size: inherit;
}

a {
  color: var(--color-primary);
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
}
```

**1.7 src/index.tsx**
```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**1.8 src/App.tsx**
```typescript
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.container}>
      <h1>Gestor ICE - React Setup ✅</h1>
      <p>Estructura lista para desarrollo</p>
    </div>
  )
}

export default App
```

**1.9 src/App.module.css**
```css
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: var(--spacing-md);
}

.container h1 {
  font-size: var(--font-size-2xl);
  color: var(--color-primary);
}
```

### ✅ Criterios de Aceptación

- [ ] `npm run dev` inicia el servidor en puerto 3000
- [ ] `npm run build` compila sin errores
- [ ] TypeScript está configurado en strict mode
- [ ] CSS variables están cargadas correctamente
- [ ] Estructura de carpetas creada
- [ ] No hay warnings en console

### 📌 Comandos

```bash
# Iniciar desarrollo
npm run dev

# Compilar
npm run build

# Verificar tipos
npx tsc --noEmit
```

---

## TASK 2: Tipos TypeScript y Context API

### 📌 Objetivos
- Definir todas las interfaces de dominio
- Crear Context API con useReducer
- Implementar reducer con todas las acciones
- Crear servicio de gestión de estado

### 📂 Archivos a Crear

```
src/
├── types/
│   ├── index.ts
│   ├── gestor.types.ts
│   └── common.types.ts
├── context/
│   ├── GestorContext.tsx
│   ├── GestorProvider.tsx
│   ├── gestorReducer.ts
│   └── useGestorState.ts
└── services/
    ├── gestorService.ts
    ├── storageService.ts
    └── validationService.ts
```

### 💻 Subtareas

**2.1 types/gestor.types.ts**
```typescript
export interface Item {
  id: string;
  nombre: string;
  descripcion: string;
  estado: 'activo' | 'en_proceso' | 'completado';
  prioridad: 'alta' | 'media' | 'baja';
  fechaInicio: Date;
  fechaFin: Date;
  responsable: string;
  equipo: string;
  estimacionHoras: number;
  progreso: number;
  etiquetas?: string[];
}

export interface Filters {
  search: string;
  estado: 'todos' | 'activo' | 'en_proceso' | 'completado';
  prioridad: 'todos' | 'alta' | 'media' | 'baja';
  responsable?: string;
  dateRange?: [Date | null, Date | null];
}

export interface GestorState {
  items: Item[];
  filters: Filters;
  loading: boolean;
  error: string | null;
  selectedItem: Item | null;
}

export type GestorAction = 
  | { type: 'ADD_ITEM'; payload: Item }
  | { type: 'UPDATE_ITEM'; payload: Item }
  | { type: 'DELETE_ITEM'; payload: string }
  | { type: 'SET_FILTERS'; payload: Filters }
  | { type: 'SELECT_ITEM'; payload: Item | null }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'LOAD_ITEMS'; payload: Item[] };
```

**2.2 context/gestorReducer.ts**
```typescript
import { GestorState, GestorAction } from '../types/gestor.types'

export const initialState: GestorState = {
  items: [],
  filters: {
    search: '',
    estado: 'todos',
    prioridad: 'todos',
  },
  loading: false,
  error: null,
  selectedItem: null,
}

export const gestorReducer = (
  state: GestorState,
  action: GestorAction
): GestorState => {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, action.payload],
        error: null,
      }

    case 'UPDATE_ITEM':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id ? action.payload : item
        ),
        selectedItem: state.selectedItem?.id === action.payload.id 
          ? action.payload 
          : state.selectedItem,
        error: null,
      }

    case 'DELETE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
        selectedItem: state.selectedItem?.id === action.payload 
          ? null 
          : state.selectedItem,
        error: null,
      }

    case 'SET_FILTERS':
      return { ...state, filters: action.payload }

    case 'SELECT_ITEM':
      return { ...state, selectedItem: action.payload }

    case 'SET_LOADING':
      return { ...state, loading: action.payload }

    case 'SET_ERROR':
      return { ...state, error: action.payload }

    case 'LOAD_ITEMS':
      return {
        ...state,
        items: action.payload,
        loading: false,
        error: null,
      }

    default:
      return state
  }
}
```

**2.3 context/GestorContext.tsx**
```typescript
import React, { createContext } from 'react'
import { GestorState, GestorAction, Item, Filters } from '../types/gestor.types'

export interface GestorContextType {
  state: GestorState
  dispatch: React.Dispatch<GestorAction>
  addItem: (item: Omit<Item, 'id'>) => void
  updateItem: (item: Item) => void
  deleteItem: (id: string) => void
  setFilters: (filters: Filters) => void
  selectItem: (item: Item | null) => void
  getFilteredItems: () => Item[]
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

export const GestorContext = createContext<GestorContextType | undefined>(undefined)
```

**2.4 context/GestorProvider.tsx**
```typescript
import React, { useReducer, useCallback } from 'react'
import { GestorContext, GestorContextType } from './GestorContext'
import { gestorReducer, initialState } from './gestorReducer'
import { Item, Filters } from '../types/gestor.types'
import { gestorService } from '../services/gestorService'

interface GestorProviderProps {
  children: React.ReactNode
}

export const GestorProvider: React.FC<GestorProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(gestorReducer, initialState)

  const addItem = useCallback((item: Omit<Item, 'id'>) => {
    try {
      const newItem = gestorService.createItem(item)
      dispatch({ type: 'ADD_ITEM', payload: newItem })
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: error instanceof Error ? error.message : 'Error adding item'
      })
    }
  }, [])

  const updateItem = useCallback((item: Item) => {
    try {
      gestorService.updateItem(item.id, item)
      dispatch({ type: 'UPDATE_ITEM', payload: item })
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: error instanceof Error ? error.message : 'Error updating item'
      })
    }
  }, [])

  const deleteItem = useCallback((id: string) => {
    try {
      gestorService.deleteItem(id)
      dispatch({ type: 'DELETE_ITEM', payload: id })
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: error instanceof Error ? error.message : 'Error deleting item'
      })
    }
  }, [])

  const setFilters = useCallback((filters: Filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters })
  }, [])

  const selectItem = useCallback((item: Item | null) => {
    dispatch({ type: 'SELECT_ITEM', payload: item })
  }, [])

  const setLoading = useCallback((loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading })
  }, [])

  const setError = useCallback((error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error })
  }, [])

  const getFilteredItems = useCallback(() => {
    return state.items.filter(item => {
      if (state.filters.search) {
        const search = state.filters.search.toLowerCase()
        if (
          !item.nombre.toLowerCase().includes(search) &&
          !item.descripcion.toLowerCase().includes(search) &&
          !item.id.toLowerCase().includes(search)
        ) {
          return false
        }
      }

      if (state.filters.estado !== 'todos' && item.estado !== state.filters.estado) {
        return false
      }

      if (state.filters.prioridad !== 'todos' && item.prioridad !== state.filters.prioridad) {
        return false
      }

      return true
    })
  }, [state.items, state.filters])

  const value: GestorContextType = {
    state,
    dispatch,
    addItem,
    updateItem,
    deleteItem,
    setFilters,
    selectItem,
    getFilteredItems,
    setLoading,
    setError,
  }

  return (
    <GestorContext.Provider value={value}>
      {children}
    </GestorContext.Provider>
  )
}
```

**2.5 context/useGestorState.ts**
```typescript
import { useContext } from 'react'
import { GestorContext, GestorContextType } from './GestorContext'

export const useGestorState = (): GestorContextType => {
  const context = useContext(GestorContext)
  if (!context) {
    throw new Error('useGestorState must be used within GestorProvider')
  }
  return context
}
```

**2.6 services/gestorService.ts**
```typescript
import { Item } from '../types/gestor.types'

export class GestorService {
  private storageKey = 'gestor_items'

  getItems(): Item[] {
    try {
      const stored = localStorage.getItem(this.storageKey)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }

  getItemById(id: string): Item | null {
    const items = this.getItems()
    return items.find(item => item.id === id) || null
  }

  createItem(item: Omit<Item, 'id'>): Item {
    const newItem: Item = {
      ...item,
      id: `ICE-${Date.now()}`,
    }
    
    const items = this.getItems()
    items.push(newItem)
    localStorage.setItem(this.storageKey, JSON.stringify(items))
    
    return newItem
  }

  updateItem(id: string, updates: Partial<Item>): Item {
    const items = this.getItems()
    const index = items.findIndex(item => item.id === id)
    
    if (index === -1) throw new Error(`Item not found: ${id}`)
    
    items[index] = { ...items[index], ...updates }
    localStorage.setItem(this.storageKey, JSON.stringify(items))
    
    return items[index]
  }

  deleteItem(id: string): void {
    const items = this.getItems()
    const filtered = items.filter(item => item.id !== id)
    localStorage.setItem(this.storageKey, JSON.stringify(filtered))
  }

  searchItems(term: string): Item[] {
    const items = this.getItems()
    const lowerTerm = term.toLowerCase()
    
    return items.filter(item =>
      item.nombre.toLowerCase().includes(lowerTerm) ||
      item.descripcion.toLowerCase().includes(lowerTerm)
    )
  }
}

export const gestorService = new GestorService()
```

**2.7 services/validationService.ts**
```typescript
import { Item } from '../types/gestor.types'

export class ValidationService {
  validateItem(item: any): Record<string, string> {
    const errors: Record<string, string> = {}

    if (!item.nombre || item.nombre.trim().length === 0) {
      errors.nombre = 'El nombre es requerido'
    }

    if (!item.descripcion || item.descripcion.trim().length === 0) {
      errors.descripcion = 'La descripción es requerida'
    }

    if (!item.fechaInicio) {
      errors.fechaInicio = 'La fecha de inicio es requerida'
    }

    if (!item.fechaFin) {
      errors.fechaFin = 'La fecha de fin es requerida'
    }

    if (
      item.fechaInicio &&
      item.fechaFin &&
      new Date(item.fechaInicio) > new Date(item.fechaFin)
    ) {
      errors.fechaFin = 'La fecha de fin debe ser posterior a la de inicio'
    }

    if (!item.responsable) {
      errors.responsable = 'El responsable es requerido'
    }

    if (item.estimacionHoras && item.estimacionHoras < 0) {
      errors.estimacionHoras = 'Las horas deben ser positivas'
    }

    return errors
  }
}

export const validationService = new ValidationService()
```

### ✅ Criterios de Aceptación

- [ ] Todos los tipos están definidos en gestor.types.ts
- [ ] Context se crea sin errores de TypeScript
- [ ] Provider exporta correctamente todas las funciones
- [ ] useGestorState() hook funciona
- [ ] GestorService persiste datos en localStorage
- [ ] ValidationService retorna errores correctos
- [ ] No hay `any` types en el código

---

## TASK 3: Componentes Common (UI Base)

### 📌 Objetivos
- Crear componentes UI reutilizables
- Implementar Button, Card, Modal, Table, Input, Select, Badge
- Estilos con CSS Modules
- Props bien tipadas

### 📂 Archivos a Crear

```
src/components/common/
├── Button/
│   ├── Button.tsx
│   └── Button.module.css
├── Card/
│   ├── Card.tsx
│   └── Card.module.css
├── Modal/
│   ├── Modal.tsx
│   └── Modal.module.css
├── Table/
│   ├── Table.tsx
│   └── Table.module.css
├── Input/
│   ├── Input.tsx
│   └── Input.module.css
├── Select/
│   ├── Select.tsx
│   └── Select.module.css
└── Badge/
    ├── Badge.tsx
    └── Badge.module.css
```

### 💻 Subtareas

**3.1 Button Component**
```typescript
// components/common/Button/Button.tsx
import React from 'react'
import styles from './Button.module.css'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success'
  size?: 'small' | 'medium' | 'large'
  loading?: boolean
  children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  children,
  className,
  ...props
}) => {
  return (
    <button
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className || ''}`}
      disabled={loading || disabled}
      {...props}
    >
      {loading ? 'Cargando...' : children}
    </button>
  )
}
```

```css
/* components/common/Button/Button.module.css */
.button {
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--border-radius-md);
  font-weight: 500;
  transition: all 0.2s ease;
  cursor: pointer;
  border: none;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.primary {
  background-color: var(--color-primary);
  color: white;

  &:hover:not(:disabled) {
    background-color: var(--color-primary-dark);
  }
}

.secondary {
  background-color: var(--color-gray-200);
  color: var(--color-gray-900);

  &:hover:not(:disabled) {
    background-color: var(--color-gray-300);
  }
}

.danger {
  background-color: var(--color-danger);
  color: white;

  &:hover:not(:disabled) {
    background-color: #991b1b;
  }
}

.success {
  background-color: var(--color-success);
  color: white;

  &:hover:not(:disabled) {
    background-color: #15803d;
  }
}

.small {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--font-size-sm);
}

.medium {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--font-size-base);
}

.large {
  padding: var(--spacing-md) var(--spacing-xl);
  font-size: var(--font-size-lg);
}
```

**3.2 Card Component**
```typescript
// components/common/Card/Card.tsx
import React from 'react'
import styles from './Card.module.css'

interface CardProps {
  title?: string
  children: React.ReactNode
  footer?: React.ReactNode
  className?: string
}

export const Card: React.FC<CardProps> = ({
  title,
  children,
  footer,
  className,
}) => {
  return (
    <div className={`${styles.card} ${className || ''}`}>
      {title && <div className={styles.header}>{title}</div>}
      <div className={styles.content}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  )
}
```

```css
/* components/common/Card/Card.module.css */
.card {
  background: white;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--color-gray-200);
  overflow: hidden;
}

.header {
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--color-gray-200);
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-gray-900);
}

.content {
  padding: var(--spacing-lg);
}

.footer {
  padding: var(--spacing-lg);
  border-top: 1px solid var(--color-gray-200);
  background-color: var(--color-gray-50);
  display: flex;
  gap: var(--spacing-md);
  justify-content: flex-end;
}
```

**3.3 Input Component**
```typescript
// components/common/Input/Input.tsx
import React from 'react'
import styles from './Input.module.css'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  className,
  id,
  ...props
}) => {
  const inputId = id || `input-${Math.random()}`

  return (
    <div className={styles.container}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`${styles.input} ${error ? styles.error : ''} ${className || ''}`}
        {...props}
      />
      {error && <span className={styles.errorText}>{error}</span>}
      {helperText && <span className={styles.helperText}>{helperText}</span>}
    </div>
  )
}
```

```css
/* components/common/Input/Input.module.css */
.container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.label {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-gray-700);
}

.input {
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--color-gray-300);
  border-radius: var(--border-radius-md);
  font-size: var(--font-size-base);
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
}

.input.error {
  border-color: var(--color-danger);

  &:focus {
    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
  }
}

.errorText {
  font-size: var(--font-size-sm);
  color: var(--color-danger);
}

.helperText {
  font-size: var(--font-size-sm);
  color: var(--color-gray-500);
}
```

**3.4 Badge Component**
```typescript
// components/common/Badge/Badge.tsx
import React from 'react'
import styles from './Badge.module.css'

interface BadgeProps {
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info'
  children: React.ReactNode
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'primary',
  children,
  className,
}) => {
  return (
    <span className={`${styles.badge} ${styles[variant]} ${className || ''}`}>
      {children}
    </span>
  )
}
```

```css
/* components/common/Badge/Badge.module.css */
.badge {
  display: inline-block;
  padding: var(--spacing-xs) var(--spacing-md);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-sm);
  font-weight: 600;
  white-space: nowrap;
}

.primary {
  background-color: rgba(37, 99, 235, 0.1);
  color: var(--color-primary);
}

.success {
  background-color: rgba(22, 163, 74, 0.1);
  color: var(--color-success);
}

.warning {
  background-color: rgba(234, 88, 12, 0.1);
  color: var(--color-warning);
}

.danger {
  background-color: rgba(220, 38, 38, 0.1);
  color: var(--color-danger);
}

.info {
  background-color: rgba(2, 132, 199, 0.1);
  color: var(--color-info);
}
```

**3.5 Select Component**
```typescript
// components/common/Select/Select.tsx
import React from 'react'
import styles from './Select.module.css'

interface Option {
  value: string | number
  label: string
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options: Option[]
  error?: string
  placeholder?: string
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  error,
  placeholder,
  className,
  id,
  ...props
}) => {
  const selectId = id || `select-${Math.random()}`

  return (
    <div className={styles.container}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`${styles.select} ${error ? styles.error : ''} ${className || ''}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  )
}
```

```css
/* components/common/Select/Select.module.css */
.container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.label {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-gray-700);
}

.select {
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--color-gray-300);
  border-radius: var(--border-radius-md);
  font-size: var(--font-size-base);
  background-color: white;
  cursor: pointer;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
}

.select.error {
  border-color: var(--color-danger);
}

.errorText {
  font-size: var(--font-size-sm);
  color: var(--color-danger);
}
```

### ✅ Criterios de Aceptación

- [ ] Todos los componentes exportan correctamente
- [ ] Props están bien tipadas con TypeScript
- [ ] Componentes son agnósticos de datos (puros)
- [ ] Estilos con CSS Modules funcionan
- [ ] No hay warnings en console
- [ ] Componentes son reutilizables

---

## TASK 4: Layouts y Componentes Base

### 📌 Objetivos  
- Crear AppLayout con sidebar y header
- Crear componentes de navegación
- Conectar con Context
- Implementar rutas básicas

### 📂 Archivos a Crear

```
src/
├── components/layouts/
│   ├── AppLayout.tsx
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   └── Layout.module.css
├── hooks/
│   └── useNavigation.ts
└── App.tsx (actualizar)
```

### ✅ Criterios de Aceptación

- [ ] AppLayout renderiza correctamente
- [ ] Sidebar es responsive
- [ ] Header muestra información relevante
- [ ] Navegación funciona
- [ ] App renderiza dentro de GestorProvider

---

## TASK 5: Dashboard y Componentes

### 📌 Objetivos
- Crear Dashboard principal
- Implementar cards de métricas
- Tabla de ítems recientes
- Gráficos básicos

### 📂 Archivos a Crear

```
src/components/features/Dashboard/
├── Dashboard.tsx
├── DashboardCards.tsx
├── RecentItemsTable.tsx
├── Dashboard.module.css
└── useMetrics.ts (hook)
```

### ✅ Criterios de Aceptación

- [ ] Dashboard muestra 4 métricas
- [ ] Tabla de items recientes funciona
- [ ] Conecta correctamente con Context
- [ ] Datos se actualizan en tiempo real

---

## TASK 6: Formulario CRUD y Validaciones

### 📌 Objetivos
- Crear formulario multi-section
- Validaciones en tiempo real
- Operaciones CRUD
- Manejo de errores

### 📂 Archivos a Crear

```
src/components/features/FormItem/
├── FormItem.tsx
├── FormBasicSection.tsx
├── FormDatesSection.tsx
├── FormTechnicalSection.tsx
├── FormItem.module.css
└── useFormItem.ts (hook)
```

### ✅ Criterios de Aceptación

- [ ] Formulario valida campos
- [ ] CRUD completo funciona (Create, Read, Update, Delete)
- [ ] Errores se muestran correctamente
- [ ] Datos persisten en localStorage

---

## TASK 7: Listado con Filtros y Reportes

### 📌 Objetivos
- Tabla con paginación
- Filtros avanzados
- Reportes y análisis básicos
- Export de datos

### 📂 Archivos a Crear

```
src/components/features/
├── ItemList/
│   ├── ItemList.tsx
│   ├── FilterBar.tsx
│   ├── ItemsTable.tsx
│   └── ItemList.module.css
└── Reports/
    ├── Reports.tsx
    ├── ReportsOverview.tsx
    ├── ReportsCharts.tsx
    └── Reports.module.css
```

### ✅ Criterios de Aceptación

- [ ] Tabla pagina correctamente
- [ ] Filtros funcionan
- [ ] Búsqueda por texto funciona
- [ ] Export CSV funciona
- [ ] Reportes muestran datos correctos

---

## TASK 8: Integración, Testing y Deploy

### 📌 Objetivos
- Integración de todos los componentes
- Testing básico
- Optimizaciones
- Preparación para producción

### 📂 Archivos a Crear

```
src/
├── __tests__/
│   ├── App.test.tsx
│   ├── components/
│   │   └── Button.test.tsx
│   └── services/
│       └── gestorService.test.ts
├── vite-env.d.ts
└── setupTests.ts
```

### ✅ Criterios de Aceptación

- [ ] Todos los componentes se renderean
- [ ] Flujo completo CRUD funciona
- [ ] No hay errors o warnings en consola
- [ ] App funciona offline (localStorage)
- [ ] Build genera archivos optimizados
- [ ] Performance > 80 (Lighthouse)

---

## 📊 GRAFO DE DEPENDENCIAS

```
Task 1 (Setup)
├─→ Task 2 (Context)
│   ├─→ Task 5 (Dashboard)
│   ├─→ Task 6 (Form)
│   └─→ Task 7 (List/Reports)
│       └─→ Task 8 (Integration)
│
├─→ Task 3 (Common Components)
│   ├─→ Task 4 (Layouts)
│   │   ├─→ Task 5 (Dashboard)
│   │   ├─→ Task 6 (Form)
│   │   └─→ Task 7 (List/Reports)
│   │       └─→ Task 8 (Integration)
```

**Tareas que pueden correr en paralelo:**
- Task 3 y Task 2 (después Task 1)
- Task 5, 6, 7 (después Task 2, 3, 4)

---

## 🛠️ CONFIGURACIÓN GLOBAL

```yaml
# gestor.config.yml
app:
  name: "Gestor ICE"
  version: "0.1.0"
  
colors:
  primary: "#2563eb"
  success: "#16a34a"
  warning: "#ea580c"
  danger: "#dc2626"

features:
  pagination: true
  export: true
  filters: true
  reports: true

itemsPerPage: 10
maxItemsDisplay: 1000
```

---

## 📖 REFERENCES

- [ARQUITECTURA.md](./ARQUITECTURA.md) - Detalles técnicos completos
- [dashboard.html](../dashboard.html) - Referencia visual
- [formulario.html](../formulario.html) - Referencia visual
- [listado.html](../listado.html) - Referencia visual
- React Docs: https://react.dev
- TypeScript Docs: https://www.typescriptlang.org/docs
