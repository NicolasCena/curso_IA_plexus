# 📊 Carpeta Design - Diagramas de Flujo

Colección de diagramas interactivos que visualizan la arquitectura y flujos de Gestor ICE.

## 📂 Archivos

### `01-inicio.html` 🏠
**Página de inicio** con índice de todos los diagramas
- Grid de 4 diagramas disponibles
- Guía de lectura recomendada
- Links de navegación

**Abre este primero** →

---

### `02-flujo-datos.html` 📊
**Flujo de Datos Completo**

Muestra cómo interactúan todos los componentes en la aplicación:
- Usuario → Componentes → Hooks
- Hooks → Context API → Reducer  
- Reducer → Estado Global → localStorage
- localStorage → Servicios → Persistencia

**Público:** Para entender la arquitectura general

---

### `03-flujo-crud.html` 📝
**Flujo CRUD - Crear/Editar Ítems**

Proceso paso a paso de creación/edición:
1. Usuario completa formulario
2. ValidationService valida los datos
3. Si es válido → dispatch ADD_ITEM/UPDATE_ITEM
4. GestorService guarda en localStorage
5. Contexto se actualiza
6. Componentes se re-renderizan automáticamente

**Público:** Para entender cómo funcionan las operaciones CRUD

---

### `04-estructura-componentes.html` 🏗️
**Estructura Jerárquica de Componentes**

Organización visual de:
- **App.tsx** - Raíz
- **GestorProvider** - Context + Reducer
- **AppLayout** - Sidebar + Header
- **Componentes Feature** - Dashboard, FormItem, ItemList, Reports
- **Componentes Common** - Button, Card, Input, Table, etc.
- **Estado & Servicios** - Context, Reducer, Hooks, Services

Incluye tabla con descripción de cada componente

**Público:** Para entender la organización del código

---

### `05-acciones-reducer.html` ⚙️
**8 Acciones del Reducer**

Detalla cada acción disponible:
- ➕ **ADD_ITEM** - Agregar ítem nuevo
- ✏️ **UPDATE_ITEM** - Actualizar ítem existente
- 🗑️ **DELETE_ITEM** - Eliminar ítem
- 🔍 **SET_FILTERS** - Actualizar filtros
- 📌 **SELECT_ITEM** - Seleccionar un ítem
- ⏳ **SET_LOADING** - Control de carga
- ⚠️ **SET_ERROR** - Mensajes de error
- 📂 **LOAD_ITEMS** - Cargar ítems

Incluye tabla con:
- Nombre de acción
- Descripción
- Tipo de payload
- Efecto en el estado

**Público:** Para entender cómo controlar el estado

---

## 🚀 Cómo Usar

### Opción 1: Lectura Completa
1. Abre `01-inicio.html` en tu navegador
2. Sigue la guía recomendada (2 → 3 → 4 → 5)
3. Cada diagrama tiene botones de navegación

### Opción 2: Solo Lectura de un Diagrama
Abre directamente el archivo HTML que necesites

---

## 🎨 Tecnología

- **Mermaid.js** - Renderizado de diagramas
- **HTML5 + CSS3** - Estilos y responsividad
- **Gradientes CSS** - Diseño visual moderno

---

## 📖 Referencias

- [docs/ARQUITECTURA.md](../docs/ARQUITECTURA.md) - Guía técnica detallada
- [docs/PLAN_IMPLEMENTACION.md](../docs/PLAN_IMPLEMENTACION.md) - 8 tareas con código
- [dashboard.html](../dashboard.html) - Mockup de UI

---

**Última actualización:** Marzo 2026  
**Estado:** ✅ Diagramas listos para referencia
