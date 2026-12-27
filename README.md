# Gestor de tareas con filtros

Lista de tareas para crear, editar, completar, filtrar, ordenar y eliminar tareas. Se guardan en el navegador con `localStorage`.

Ejercicio BS-R2 de Diseño de Interfaces Web · Bootstrap y React · Dani Satorre

## Instalación y ejecución

Hace falta Node.js en versión LTS.

```bash
npm install
npm run dev
```

Después, abre http://localhost:5173.

## Estructura de componentes

```
src/
├── main.jsx               Carga Bootstrap y monta la aplicación
├── App.jsx                Dueño del estado: tareas, filtro, orden y modal
├── components/
│   ├── TaskForm.jsx       Formulario controlado y validado (crear y editar)
│   ├── Filters.jsx        Filtros (btn-group) y orden
│   ├── TaskList.jsx       Lista (list-group) o mensaje de lista vacía
│   ├── TaskItem.jsx       Una tarea con su badge y sus botones
│   └── ConfirmModal.jsx   Modal de confirmación
└── utils/
    ├── almacen.js         Lee y guarda en localStorage
    ├── fechas.js          Formato de fecha
    └── ordenar.js         Orden por fecha o prioridad
```

Los datos bajan por props y los cambios suben llamando a funciones de `App` (`onGuardar`, `onAlternar`, `onBorrar`...).

## Decisiones

- **Elevación del estado:** el formulario y la lista necesitan las mismas tareas, así que el array vive en `App`.
- **Valores derivados:** las tareas filtradas y el contador se calculan en cada render en vez de guardarse en otro estado, para que no se desincronicen.
- **Modal controlado por React:** el estado `tareaABorrar` decide si se pinta. Así no hay dos sistemas (React y el JS de Bootstrap) tocando el mismo elemento.
- **Un solo formulario para crear y editar:** al cambiar la `key`, React lo vuelve a crear con los datos de la tarea elegida.

## Uso de IA y código externo

Los datos de ejemplo y el bloque de la estrucutra de componentes del README se han generado IA.

La IA también me ha ayudado a retocar alguna parte del diseño como el modal de confirmación.

Documentación oficial de las herramientas usadas:

- Bootstrap: https://getbootstrap.com/docs
- React: https://react.dev