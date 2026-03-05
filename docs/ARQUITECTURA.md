# 📐 Estructura y Arquitectura - Gestor ICE (React + TypeScript)

## 1. ESTRUCTURA DE CARPETAS RECOMENDADA

```
src/
├── components/
│   ├── common/                    # Componentes UI reutilizables
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.module.css
│   │   │   └── Button.types.ts
│   │   ├── Card/
│   │   ├── Modal/
│   │   ├── Table/
│   │   ├── Input/
│   │   ├── Select/
│   │   └── Badge/
│   │
│   ├── features/                  # Componentes de negocio/features
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── DashboardCards.tsx
│   │   │   ├── RecentItems.tsx
│   │   │   └── Dashboard.module.css
│   │   │
│   │   ├── FormItem/
│   │   │   ├── FormItem.tsx
│   │   │   ├── FormBasicSection.tsx
│   │   │   ├── FormDatesSection.tsx
│   │   │   ├── FormTechnicalSection.tsx
│   │   │   └── FormItem.module.css
│   │   │
│   │   ├── ItemList/
│   │   │   ├── ItemList.tsx
│   │   │   ├── FilterBar.tsx
│   │   │   ├── ItemsTable.tsx
│   │   │   └── ItemList.module.css
│   │   │
│   │   ├── ItemDetail/
│   │   │   ├── ItemDetail.tsx
│   │   │   └── ItemDetail.module.css
│   │   │
│   │   └── Reports/
│   │       ├── Reports.tsx
│   │       ├── ReportsOverview.tsx
│   │       ├── ReportsCharts.tsx
│   │       └── Reports.module.css
│   │
│   └── layouts/                   # Layouts principales
│       ├── AppLayout.tsx          # Layout con sidebar + header
│       ├── AuthLayout.tsx
│       └── Layout.module.css
│
├── hooks/                          # Custom hooks reutilizables
│   ├── useGestorState.ts          # Hook para acceder al estado
│   ├── useForm.ts                 # Hook para formularios
│   ├── useFilters.ts              # Hook para filtros
│   ├── usePagination.ts           # Hook para paginación
│   └── useLocalStorage.ts         # Hook para localStorage
│
├── context/                        # Context API para estado global
│   ├── GestorContext.tsx          # Context principal
│   ├── GestorProvider.tsx         # Provider
│   └── gestorReducer.ts           # Reducer para acciones
│
├── types/                          # Tipos TypeScript
│   ├── index.ts
│   ├── gestor.types.ts            # Tipos del dominio
│   ├── api.types.ts               # Tipos de API
│   └── filters.types.ts           # Tipos de filtros
│
├── services/                       # Lógica de negocio/servicios
│   ├── gestorService.ts           # CRUD de ítems
│   ├── storageService.ts          # Gestión de localStorage
│   ├── validationService.ts       # Validaciones
│   └── reportService.ts           # Lógica de reportes
│
├── utils/                          # Funciones utilitarias
│   ├── constants.ts               # Constantes globales
│   ├── helpers.ts                 # Funciones auxiliares
│   ├── formatters.ts              # Formateadores (fechas, etc)
│   └── validators.ts              # Validadores
│
├── styles/                         # Estilos globales
│   ├── globals.css
│   ├── variables.css              # Variables CSS
│   └── reset.css
│
├── App.tsx                         # Componente raíz
├── App.module.css
├── index.tsx                       # Entrada de la app
└── index.css
```

---

## 2. DIVISIÓN EN COMPONENTES

### 2.1 Componentes Common (Reutilizables)

Componentes UI básicos sin dependencias de estado global. Se utilizan en toda la aplicación.

```typescript
// Button.tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  onClick?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

// Card.tsx
interface CardProps {
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

// Table.tsx
interface TableProps {
  columns: Column[];
  data: any[];
  onRowClick?: (row: any) => void;
  sortable?: boolean;
}
```

### 2.2 Componentes Feature (Negocio)

Componentes conectados con el contexto y la lógica de negocio.

**Dashboard/** - Panel principal
- Dashboard.tsx (contenedor)
- DashboardCards.tsx (métricas)
- RecentItemsTable.tsx (tabla)

**FormItem/** - Formulario CRUD
- FormItem.tsx (contenedor)
- FormBasicSection.tsx
- FormDatesSection.tsx
- FormTechnicalSection.tsx

**ItemList/** - Listado con filtros
- ItemList.tsx (contenedor)
- FilterBar.tsx (filtros)
- ItemsTable.tsx (tabla)

**Reports/** - Reportes y análisis
- Reports.tsx (contenedor)
- ReportsOverview.tsx
- ReportsAnalysis.tsx
- Charts.tsx (componente de gráficos)

---

## 3. GESTIÓN DE ESTADO (Context API + useReducer)

### 3.1 Tipos del Context

```typescript
// types/gestor.types.ts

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
  estado: string;
  prioridad: string;
  responsable?: string;
  dateRange?: [Date, Date];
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

### 3.2 Reducer

```typescript
// context/gestorReducer.ts

export const gestorReducer = (
  state: GestorState,
  action: GestorAction
): GestorState => {
  switch (action.type) {
    case 'ADD_ITEM':
      return { ...state, items: [...state.items, action.payload] };
    
    case 'UPDATE_ITEM':
      return {
        ...state,
        items: state.items.map(i => 
          i.id === action.payload.id ? action.payload : i
        )
      };
    
    case 'DELETE_ITEM':
      return {
        ...state,
        items: state.items.filter(i => i.id !== action.payload)
      };
    
    case 'SET_FILTERS':
      return { ...state, filters: action.payload };
    
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'LOAD_ITEMS':
      return { ...state, items: action.payload, loading: false };
    
    default:
      return state;
  }
};
```

### 3.3 Provider

```typescript
// context/GestorProvider.tsx

interface GestorContextType {
  state: GestorState;
  dispatch: React.Dispatch<GestorAction>;
  addItem: (item: Item) => void;
  updateItem: (item: Item) => void;
  deleteItem: (id: string) => void;
  setFilters: (filters: Filters) => void;
  getFilteredItems: () => Item[];
}

export const GestorContext = createContext<GestorContextType | undefined>(undefined);

export const GestorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gestorReducer, initialState);

  const value: GestorContextType = {
    state,
    dispatch,
    addItem: (item: Item) => dispatch({ type: 'ADD_ITEM', payload: item }),
    updateItem: (item: Item) => dispatch({ type: 'UPDATE_ITEM', payload: item }),
    deleteItem: (id: string) => dispatch({ type: 'DELETE_ITEM', payload: id }),
    setFilters: (filters: Filters) => dispatch({ type: 'SET_FILTERS', payload: filters }),
    getFilteredItems: () => {
      return state.items.filter(item => {
        if (state.filters.search && !item.nombre.includes(state.filters.search)) return false;
        if (state.filters.estado && item.estado !== state.filters.estado) return false;
        if (state.filters.prioridad && item.prioridad !== state.filters.prioridad) return false;
        return true;
      });
    }
  };

  return (
    <GestorContext.Provider value={value}>
      {children}
    </GestorContext.Provider>
  );
};
```

---

## 4. CUSTOM HOOKS REUTILIZABLES

### 4.1 useGestorState

```typescript
// hooks/useGestorState.ts

export const useGestorState = (): GestorContextType => {
  const context = useContext(GestorContext);
  if (!context) {
    throw new Error('useGestorState must be used within GestorProvider');
  }
  return context;
};
```

### 4.2 useForm

```typescript
// hooks/useForm.ts

interface UseFormOptions<T> {
  initialValues: T;
  onSubmit: (values: T) => Promise<void> | void;
  validate?: (values: T) => Record<string, string>;
}

export const useForm = <T extends Record<string, any>>({
  initialValues,
  onSubmit,
  validate,
}: UseFormOptions<T>) => {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e: React.FocusEvent<any>) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate) {
      const newErrors = validate(values);
      setErrors(newErrors);
      if (Object.keys(newErrors).length > 0) return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setValues,
  };
};
```

### 4.3 useFilters

```typescript
// hooks/useFilters.ts

export const useFilters = (initialFilters: Filters) => {
  const [filters, setFilters] = useState<Filters>(initialFilters);

  const updateFilter = (key: keyof Filters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters(initialFilters);
  };

  return { filters, updateFilter, clearFilters, setFilters };
};
```

### 4.4 usePagination

```typescript
// hooks/usePagination.ts

export const usePagination = (items: any[], itemsPerPage: number = 10) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = items.slice(startIndex, endIndex);

  return {
    currentPage,
    totalPages,
    currentItems,
    setCurrentPage,
    goToFirstPage: () => setCurrentPage(1),
    goToLastPage: () => setCurrentPage(totalPages),
    goToNextPage: () => setCurrentPage(prev => Math.min(prev + 1, totalPages)),
    goToPreviousPage: () => setCurrentPage(prev => Math.max(prev - 1, 1)),
  };
};
```

---

## 5. FLUJO DE DATOS

```
┌─────────────────────────────────────┐
│        App.tsx (Root)              │
└────────────┬────────────────────────┘
             │
             ↓
┌─────────────────────────────────────┐
│    GestorProvider                   │
│  (Context + useReducer)             │
│  - items[]                          │
│  - filters                          │
│  - selectedItem                     │
└────────────┬────────────────────────┘
             │
             ↓
┌─────────────────────────────────────┐
│      AppLayout                      │
│  - Sidebar                          │
│  - Header                           │
│  - Content                          │
└────────────┬────────────────────────┘
             │
    ┌────────┴────────┬──────────┬───────┐
    ↓                 ↓          ↓       ↓
 Dashboard        FormItem    ItemList Reports
 (consume        (dispatch   (consume (consume
  context)       actions)    context) context)
```

---

## 6. SERVICIOS DE NEGOCIO

### 6.1 GestorService

```typescript
// services/gestorService.ts

export class GestorService {
  private storageKey = 'gestor_items';

  getItems(): Item[] {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : [];
  }

  getItemById(id: string): Item | null {
    const items = this.getItems();
    return items.find(item => item.id === id) || null;
  }

  createItem(item: Omit<Item, 'id'>): Item {
    const newItem: Item = {
      ...item,
      id: `ICE-${Date.now()}`,
    };
    
    const items = this.getItems();
    items.push(newItem);
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    
    return newItem;
  }

  updateItem(id: string, updates: Partial<Item>): Item {
    const items = this.getItems();
    const index = items.findIndex(item => item.id === id);
    
    if (index === -1) throw new Error(`Item not found: ${id}`);
    
    items[index] = { ...items[index], ...updates };
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    
    return items[index];
  }

  deleteItem(id: string): void {
    const items = this.getItems();
    const filtered = items.filter(item => item.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(filtered));
  }

  searchItems(term: string): Item[] {
    const items = this.getItems();
    const lowerTerm = term.toLowerCase();
    
    return items.filter(item =>
      item.nombre.toLowerCase().includes(lowerTerm) ||
      item.descripcion.toLowerCase().includes(lowerTerm) ||
      item.id.toLowerCase().includes(lowerTerm)
    );
  }
}

export const gestorService = new GestorService();
```

### 6.2 ValidationService

```typescript
// services/validationService.ts

export class ValidationService {
  validateItemForm(item: any): Record<string, string> {
    const errors: Record<string, string> = {};

    if (!item.nombre || item.nombre.trim().length === 0) {
      errors.nombre = 'El nombre es requerido';
    }

    if (!item.descripcion || item.descripcion.trim().length === 0) {
      errors.descripcion = 'La descripción es requerida';
    }

    if (!item.fechaInicio) {
      errors.fechaInicio = 'La fecha de inicio es requerida';
    }

    if (!item.fechaFin) {
      errors.fechaFin = 'La fecha de fin es requerida';
    }

    if (item.fechaInicio && item.fechaFin && new Date(item.fechaInicio) > new Date(item.fechaFin)) {
      errors.fechaFin = 'La fecha de fin debe ser posterior a la de inicio';
    }

    if (!item.responsable) {
      errors.responsable = 'El responsable es requerido';
    }

    if (item.estimacionHoras && item.estimacionHoras < 0) {
      errors.estimacionHoras = 'Las horas deben ser positivas';
    }

    return errors;
  }
}

export const validationService = new ValidationService();
```

---

## 7. VENTAJAS DE ESTA ARQUITECTURA

✅ **Sin dependencias externas de estado** → Context API + useReducer puro  
✅ **Totalmente tipada con TypeScript** → Seguridad de tipos en toda la app  
✅ **Escalable** → Fácil añadir nuevas features  
✅ **Reutilizable** → Componentes y hooks agnósticos  
✅ **Mantenible** → Separación clara de responsabilidades  
✅ **Performante** → useReducer optimiza re-renders  
✅ **Testeable** → Componentes puros y servicios independientes  

---

**Próximos pasos:** Ver [PLAN_IMPLEMENTACION.md](./PLAN_IMPLEMENTACION.md) para las 8 tareas
