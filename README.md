# Horizonte Viajes — Agencia de Viajes (REST + GraphQL)

Aplicación web frontend para una agencia de viajes desarrollada en **React** y **Vite**, correspondiente a la actividad de la **Semana 6** de la asignatura **Desarrollo Frontend II (PFY2202)**.

La plataforma permite explorar destinos turísticos internacionales obtenidos desde una **API REST mock** y consultar en detalle las opciones de **vuelos y hoteles** mediante una **API GraphQL mock**. Además, incorpora una suite de pruebas automatizadas para validar la lógica de negocio, el renderizado de componentes, las interacciones de usuario y la integración con ambas APIs simuladas.

---

## Demo en vivo (referencia Semana 5)

> **URL de despliegue:** [https://johanromanque.github.io/agencia-graphql/](https://johanromanque.github.io/agencia-graphql/)

---

## Funcionalidades principales

- **Catálogo de destinos (REST):** Listado de destinos con imagen, país, región, descripción y actividades populares.
- **Búsqueda y filtrado dinámico:** Filtro en tiempo real por texto (destino, país o actividad) y por región geográfica utilizando manejo de estado en React (`useState`, `useEffect`, `useMemo`).
- **Detalle de vuelos y hoteles (GraphQL + Apollo Client):** Consulta de vuelos y hoteles asociados a cada destino, incluyendo precios, fechas y disponibilidad.
- **Planificador interactivo de viaje:** Permite filtrar opciones disponibles, elegir un vuelo y un hotel, y visualizar el costo total estimado según las noches de estadía.
- **Manejo de estados de carga y error:** Indicadores visuales de carga y mensajes ante errores de red o destinos inexistentes.
- **Navegación SPA con React Router:** Rutas con `HashRouter` y vista dedicada para rutas no encontradas (404).
- **Diseño responsivo:** Interfaz construida con **Tailwind CSS v4**, adaptable a dispositivos móviles, tablets y pantallas de escritorio.
- **Suite de pruebas automatizadas:** Pruebas unitarias y de integración con **Vitest**, **React Testing Library (RTL)** y **MSW** para validar utilidades, servicios, componentes, páginas, interacciones y navegación.

---

## Tecnologías utilizadas

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router** (`HashRouter`, `Routes`, `Route`, `Link`, `NavLink`, `useParams`)
- **Apollo Client** + **GraphQL**
- **Mock Service Worker (MSW v2)** para simular backend REST y GraphQL en navegador y en pruebas (`msw/node`)
- **Vitest** + **@vitest/coverage-v8** para ejecutar pruebas y medir cobertura de código
- **React Testing Library (RTL)** + **@testing-library/user-event** + **@testing-library/jest-dom** para probar componentes e interacciones desde la perspectiva del usuario

---

## Arquitectura y organización del código

El proyecto mantiene dos principios de organización:

1. **Atomic Design:** Los componentes visuales están divididos por nivel de abstracción (`atoms`, `molecules`, `organisms` y `templates`) para favorecer su reutilización.
2. **Separación de responsabilidades:** Los componentes de vista se mantienen separados de la lógica de consumo de APIs, consultas GraphQL, manejo de estado y formateo, distribuida en `hooks/`, `services/`, `graphql/` y `utils/`.

La suite de pruebas se organiza junto a las funcionalidades que valida:

- `src/utils/` y `src/services/`: pruebas unitarias de lógica pura y consumo de servicios REST.
- `src/components/organisms/`: pruebas unitarias de renderizado y comportamiento de componentes.
- `src/pages/` y `src/App.test.jsx`: pruebas de integración de páginas, APIs simuladas, interacciones y navegación.
- `src/test/`: configuración global de pruebas (`setup.js` con servidor MSW para Node y `renderWithProviders.jsx` para Apollo Client y React Router).

---

## Integración Backend Mock (REST y GraphQL)

Ambos servicios son interceptados por **MSW** mediante `src/mocks/handlers.js`.

### 1. API REST — Listado de destinos

- **Endpoint:** `GET /api/destinos`
- **Consumido desde:** `src/services/destinosService.js` y `src/hooks/useDestinos.js`
- **Propósito:** Obtener el catálogo de destinos turísticos y entregar los datos necesarios para la búsqueda y el filtrado.

### 2. API GraphQL — Vuelos y hoteles por destino

- **Endpoint:** `POST /graphql`
- **Operación:** `GetOpcionesDestino`
- **Consumido desde:** `src/hooks/useDetalleDestino.js` mediante `useQuery` de Apollo Client
- **Propósito:** Consultar la información del destino seleccionado, sus vuelos y hoteles, junto con sus precios y disponibilidad.

---

## Pruebas automatizadas (Semana 6)

Se incorporó una suite de pruebas automatizadas utilizando **Vitest**, **React Testing Library (RTL)** y **Mock Service Worker (MSW)** (`msw/node`), reutilizando los mismos handlers REST y GraphQL de la aplicación.

### Comandos de prueba

| Comando                 | Descripción                                                                              |
| :---------------------- | :--------------------------------------------------------------------------------------- |
| `npm test`              | Ejecuta todas las pruebas una sola vez.                                                  |
| `npm run test:watch`    | Ejecuta las pruebas en modo interactivo al detectar cambios.                             |
| `npm run test:coverage` | Ejecuta la suite y genera el informe de cobertura en consola y en `coverage/index.html`. |

### Detalle de la suite de pruebas (7 archivos · 15 pruebas)

| Archivo                                             | Tipo                    | Comportamiento verificado                                                                                                                                                 |
| :-------------------------------------------------- | :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/utils/formatters.test.js`                      | Unitaria                | Formateo de moneda USD (`es-CL`) y cálculo de noches, incluyendo fechas iguales o invertidas.                                                                             |
| `src/services/destinosService.test.js`              | Unitaria / MSW          | Consumo del endpoint REST `/api/destinos` y manejo de errores HTTP 500.                                                                                                   |
| `src/components/organisms/DestinationCard.test.jsx` | Unitaria / RTL          | Renderizado de imagen, datos del destino, actividades populares y enlace al detalle.                                                                                      |
| `src/components/organisms/HotelCard.test.jsx`       | Unitaria / RTL          | Selección de hotel disponible (`onSeleccionar`), estado seleccionado y botón deshabilitado sin cupo.                                                                      |
| `src/pages/Destinos.test.jsx`                       | Integración / RTL + MSW | Estado de carga REST, filtrado por región, búsqueda por actividad, estado sin resultados y manejo de error de red.                                                        |
| `src/pages/DetalleDestino.test.jsx`                 | Integración / RTL + MSW | Consulta GraphQL (`GetOpcionesDestino`), filtro de opciones disponibles, selección de vuelo y hotel, cálculo del total estimado, limpieza del plan y destino inexistente. |
| `src/App.test.jsx`                                  | Integración             | Navegación `Inicio → Destinos (REST) → DetalleDestino (GraphQL)` y renderizado de página 404.                                                                             |

### Resultados de cobertura (`npm run test:coverage`)

Los resultados obtenidos superan ampliamente el mínimo requerido del **50 %** en las tres métricas solicitadas:

| Métrica              | Mínimo requerido | Cobertura obtenida |  Detalle  |
| :------------------- | :--------------: | :----------------: | :-------: |
| Sentencias (`Stmts`) |       50 %       |    **94,40 %**     | 135 / 143 |
| Funciones (`Funcs`)  |       50 %       |    **96,42 %**     |  54 / 56  |
| Líneas (`Lines`)     |       50 %       |    **95,41 %**     | 125 / 131 |
| Ramas (`Branch`)     |        —         |    **89,18 %**     | 99 / 111  |

El informe detallado queda disponible en `coverage/index.html` después de ejecutar `npm run test:coverage`.

### Evidencia de ejecución y cobertura

#### 1. Ejecución de la suite de pruebas (`npm test`)

![Ejecución de pruebas unitarias e integración con Vitest](docs/capturas/captura1.png)

#### 2. Informe de cobertura en terminal (`npm run test:coverage`)

![Tabla de cobertura V8 en consola](docs/capturas/captura2.png)

#### 3. Reporte general de cobertura en formato HTML (`coverage/index.html`)

![Reporte HTML general de cobertura](docs/capturas/captura3.png)

#### 4. Inspección de cobertura por archivo (`src/pages/DetalleDestino.jsx`)

![Detalle de cobertura en DetalleDestino.jsx](docs/capturas/captura4.png)

---

## Rutas de la aplicación

| Ruta                     | Vista                | Descripción                                                                      |
| :----------------------- | :------------------- | :------------------------------------------------------------------------------- |
| `/#/`                    | `Inicio`             | Página de bienvenida y acceso directo al explorador de destinos.                 |
| `/#/destinos`            | `Destinos`           | Listado de destinos desde REST con barra de búsqueda y filtro por región.        |
| `/#/destinos/:destinoId` | `DetalleDestino`     | Consulta GraphQL de vuelos, hoteles, fechas, disponibilidad y resumen del viaje. |
| `/#/*`                   | `PaginaNoEncontrada` | Página de error 404 para rutas inexistentes.                                     |

---

## Instalación y ejecución local

1. **Clonar el repositorio:**

   ```bash
   git clone [https://github.com/Johanromanque/pruebas-unitarias-vitest-rtl.git](https://github.com/Johanromanque/pruebas-unitarias-vitest-rtl.git)
   cd pruebas-unitarias-vitest-rtl
   ```

2. **Instalar dependencias:**

   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo:**

   ```bash
   npm run dev
   ```

   Abrir en el navegador la URL indicada por Vite (por defecto `http://localhost:5173`).

4. **Ejecutar las pruebas:**

   ```bash
   npm test
   ```

5. **Generar el informe de cobertura:**

   ```bash
   npm run test:coverage
   ```

   Abrir `coverage/index.html` en el navegador para revisar el detalle línea por línea.

6. **Compilar para producción:**

   ```bash
   npm run build
   ```

---

## Pruebas en navegadores y responsividad

Se mantiene la verificación funcional de la aplicación en navegadores y distintas resoluciones, validando además las solicitudes REST y GraphQL desde la pestaña _Network_ de DevTools:

| Navegador       | Carga REST (`/api/destinos`) | Consulta GraphQL (`GetOpcionesDestino`) | Navegación React Router | Diseño responsivo |
| :-------------- | :--------------------------: | :-------------------------------------: | :---------------------: | :---------------: |
| Google Chrome   |              OK              |                   OK                    |           OK            |        OK         |
| Microsoft Edge  |              OK              |                   OK                    |           OK            |        OK         |
| Mozilla Firefox |              OK              |                   OK                    |           OK            |        OK         |

---

## Autor

- **Estudiante:** Johan Romanque
- **Asignatura:** Desarrollo Frontend II (`PFY2202`) — Duoc UC Online
- **Actividad:** Semana 6 — Desarrollando y ejecutando pruebas unitarias
