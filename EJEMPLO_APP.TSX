// ============================================================================
// 📄 APP.TSX - Componente Raíz de la Aplicación
// ============================================================================
// Este archivo es el punto de entrada de la aplicación React.
// Configura el Context que proporciona el estado global a toda la app.
// ============================================================================

import React from 'react';
import { GestorProvider } from './context/GestorProvider';
import { AppLayout } from './components/layouts/AppLayout';
import './App.module.css';

/**
 * Componente principal de la aplicación
 * 
 * Estructura:
 * - GestorProvider: Proporciona el estado global (Context API + useReducer)
 * - AppLayout: Layout principal con sidebar, header y contenido
 */
const App: React.FC = () => {
  return (
    <GestorProvider>
      <AppLayout />
    </GestorProvider>
  );
};

export default App;

// ============================================================================
// ============================================================================

// contexts/GestorContext.tsx
// ────────────────────────────────────────────────────────────────────────

import React, { createContext, useReducer, ReactNode } from 'react';

// Types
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

// Contexto
interface GestorContextType {
  state: GestorState;
  dispatch: React.Dispatch<GestorAction>;
  // Acciones helpers
  addItem: (item: Omit<Item, 'id'>) => void;
  updateItem: (id: string, item: Partial<Item>) => void;
  deleteItem: (id: string) => void;
  setFilters: (filters: Filters) => void;
  getFilteredItems: () => Item[];
}

export const GestorContext = createContext<GestorContextType | undefined>(undefined);

// ============================================================================
// ============================================================================

// context/gestorReducer.ts
// ────────────────────────────────────────────────────────────────────────

/**
 * Reducer para gestionar el estado global
 * Procesa todas las acciones que modifican el estado
 */
export const gestorReducer = (
  state: GestorState,
  action: GestorAction
): GestorState => {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, action.payload],
      };

    case 'UPDATE_ITEM':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id ? action.payload : item
        ),
      };

    case 'DELETE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
      };

    case 'SET_FILTERS':
      return {
        ...state,
        filters: action.payload,
      };

    case 'SELECT_ITEM':
      return {
        ...state,
        selectedItem: action.payload,
      };

    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
      };

    case 'LOAD_ITEMS':
      return {
        ...state,
        items: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};

// ============================================================================
// ============================================================================

// context/GestorProvider.tsx
// ────────────────────────────────────────────────────────────────────────

import { ReactNode, useCallback } from 'react';

const INITIAL_STATE: GestorState = {
  items: [],
  filters: {
    search: '',
    estado: '',
    prioridad: '',
  },
  loading: false,
  error: null,
  selectedItem: null,
};

/**
 * Provider que envuelve la aplicación y proporciona el estado global
 */
export const GestorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gestorReducer, INITIAL_STATE);

  // Acción: Agregar item
  const addItem = useCallback(
    (item: Omit<Item, 'id'>) => {
      const newItem: Item = {
        ...item,
        id: `ICE-${Date.now()}`,
      };
      dispatch({ type: 'ADD_ITEM', payload: newItem });
    },
    []
  );

  // Acción: Actualizar item
  const updateItem = useCallback(
    (id: string, item: Partial<Item>) => {
      const existingItem = state.items.find(i => i.id === id);
      if (existingItem) {
        dispatch({
          type: 'UPDATE_ITEM',
          payload: { ...existingItem, ...item } as Item,
        });
      }
    },
    [state.items]
  );

  // Acción: Eliminar item
  const deleteItem = useCallback((id: string) => {
    dispatch({ type: 'DELETE_ITEM', payload: id });
  }, []);

  // Acción: Establecer filtros
  const setFilters = useCallback((filters: Filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  }, []);

  // Obtener items filtrados
  const getFilteredItems = useCallback((): Item[] => {
    return state.items.filter(item => {
      // Filtro de búsqueda
      if (state.filters.search) {
        const searchLower = state.filters.search.toLowerCase();
        if (
          !item.nombre.toLowerCase().includes(searchLower) &&
          !item.descripcion.toLowerCase().includes(searchLower) &&
          !item.id.toLowerCase().includes(searchLower)
        ) {
          return false;
        }
      }

      // Filtro de estado
      if (state.filters.estado && item.estado !== state.filters.estado) {
        return false;
      }

      // Filtro de prioridad
      if (state.filters.prioridad && item.prioridad !== state.filters.prioridad) {
        return false;
      }

      // Filtro de responsable
      if (state.filters.responsable && item.responsable !== state.filters.responsable) {
        return false;
      }

      return true;
    });
  }, [state.items, state.filters]);

  const value: GestorContextType = {
    state,
    dispatch,
    addItem,
    updateItem,
    deleteItem,
    setFilters,
    getFilteredItems,
  };

  return (
    <GestorContext.Provider value={value}>
      {children}
    </GestorContext.Provider>
  );
};

// ============================================================================
// ============================================================================

// hooks/useGestorState.ts
// ────────────────────────────────────────────────────────────────────────

/**
 * Custom hook para acceder al estado global del Gestor
 * Debe usarse dentro de un GestorProvider
 */
export const useGestorState = (): GestorContextType => {
  const context = React.useContext(GestorContext);

  if (!context) {
    throw new Error(
      'useGestorState must be used within a GestorProvider'
    );
  }

  return context;
};

// ============================================================================
// ============================================================================

// Ejemplo de uso en un componente
// ────────────────────────────────────────────────────────────────────────

/**
 * EJEMPLO: Dashboard Component
 */
const DashboardExample = () => {
  const { state, getFilteredItems } = useGestorState();

  const filteredItems = getFilteredItems();
  const metrics = {
    total: state.items.length,
    activos: state.items.filter(i => i.estado === 'activo').length,
    proceso: state.items.filter(i => i.estado === 'en_proceso').length,
    completados: state.items.filter(i => i.estado === 'completado').length,
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <div>Total: {metrics.total}</div>
      <div>Activos: {metrics.activos}</div>
      <div>En Proceso: {metrics.proceso}</div>
      <div>Completados: {metrics.completados}</div>
      
      <h3>Items recientes</h3>
      {state.items.slice(0, 5).map(item => (
        <div key={item.id}>{item.nombre}</div>
      ))}
    </div>
  );
};

/**
 * EJEMPLO: Formulario Component
 */
const FormItemExample = () => {
  const { addItem } = useGestorState();
  const [formData, setFormData] = React.useState({
    nombre: '',
    descripcion: '',
    estado: 'activo',
    prioridad: 'media',
    fechaInicio: new Date(),
    fechaFin: new Date(),
    responsable: '',
    equipo: '',
    estimacionHoras: 0,
    progreso: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addItem(formData);
    setFormData({
      nombre: '',
      descripcion: '',
      estado: 'activo',
      prioridad: 'media',
      fechaInicio: new Date(),
      fechaFin: new Date(),
      responsable: '',
      equipo: '',
      estimacionHoras: 0,
      progreso: 0,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nombre"
        value={formData.nombre}
        onChange={(e) =>
          setFormData({ ...formData, nombre: e.target.value })
        }
      />
      <textarea
        placeholder="Descripción"
        value={formData.descripcion}
        onChange={(e) =>
          setFormData({ ...formData, descripcion: e.target.value })
        }
      />
      <button type="submit">Crear Ítem</button>
    </form>
  );
};

/**
 * EJEMPLO: Lista de Items con Filtros
 */
const ItemListExample = () => {
  const { state, getFilteredItems, setFilters } = useGestorState();

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({
      ...state.filters,
      search: e.target.value,
    });
  };

  const filteredItems = getFilteredItems();

  return (
    <div>
      <input
        type="text"
        placeholder="Buscar..."
        onChange={handleFilterChange}
      />
      <ul>
        {filteredItems.map(item => (
          <li key={item.id}>
            {item.nombre} - {item.estado}
          </li>
        ))}
      </ul>
    </div>
  );
};

// ============================================================================
// FIN DE EJEMPLOS
// ============================================================================
