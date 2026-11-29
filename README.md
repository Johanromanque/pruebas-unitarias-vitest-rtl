# Horizonte Viajes --- Agencia de Viajes (REST + GraphQL)

Aplicación web frontend para una agencia de viajes desarrollada en
**React** y **Vite**, correspondiente a la actividad de la **Semana 6**
de la asignatura **Desarrollo Frontend II (PFY2202)**.

La plataforma permite explorar destinos turísticos internacionales
obtenidos desde una **API REST mock** y consultar en detalle las
opciones de **vuelos y hoteles** mediante una **API GraphQL mock**.
Además, incorpora pruebas automatizadas para validar la lógica de
negocio, el renderizado de componentes, las interacciones de usuario y
la integración con ambas APIs simuladas.

---

## Demo en vivo (GitHub Pages)

> **URL de despliegue:**
> <https://johanromanque.github.io/agencia-graphql/>

---

## Funcionalidades principales

- **Catálogo de destinos (REST):** Listado de destinos con imagen,
  país, región, descripción y actividades populares.
- **Búsqueda y filtrado dinámico:** Filtro en tiempo real por texto
  (destino, país o actividad) y por región geográfica utilizando
  manejo de estado en React (`useState`, `useEffect`, `useMemo`).
- **Detalle de vuelos y hoteles (GraphQL + Apollo Client):** Consulta
  de vuelos y hoteles asociados a cada destino, incluyendo precios,
  fechas y disponibilidad.
- **Planificador interactivo de viaje:** Permite filtrar opciones
  disponibles, elegir un vuelo y un hotel, y visualizar el costo total
  estimado según las noches de estadía.
- **Manejo de estados de carga y error:** Indicadores visuales de
  carga y mensajes ante errores de red o destinos inexistentes.
- **Navegación SPA con React Router:** Rutas con `HashRouter`,
  compatibles con GitHub Pages, y vista dedicada para rutas no
  encontradas (404).
- **Diseño responsivo:** Interfaz construida con **Tailwind CSS v4**,
  adaptable a dispositivos móviles, tablets y pantallas de escritorio.
- **Suite de pruebas automatizadas:** Pruebas unitarias y de
  integración con Vitest, React Testing Library y MSW para validar
  servicios, componentes, páginas, interacciones y navegación.

---

## Tecnologías utilizadas

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router** (`HashRouter`, `Routes`, `Route`, `Link`,
  `NavLink`, `useParams`)
- **Apollo Client** + **GraphQL**
- **Mock Service Worker (MSW v2)** para simular backend REST y GraphQL
- **Vitest** para ejecutar pruebas y medir cobertura
- **React Testing Library (RTL)** para probar componentes e
  interacciones desde la perspectiva del usuario
- **MSW (`msw/node`)** para simular respuestas de las APIs durante las
  pruebas
- **gh-pages** para publicación automática

---

## Arquitectura y organización del código

El proyecto mantiene dos principios de organización:

1.  **Atomic Design:** Los componentes visuales están divididos por
    nivel de abstracción (`atoms`, `molecules`, `organisms` y
    `templates`) para favorecer su reutilización.
2.  **Separación de responsabilidades:** Los componentes de vista se
    mantienen separados de la lógica de consumo de APIs, consultas
    GraphQL, manejo de estado y formateo, distribuida en `hooks/`,
    `services/`, `graphql/` y `utils/`.

La suite de pruebas se organiza junto a las funcionalidades que valida:

- `utils/` y `services/`: pruebas de lógica y consumo de servicios.
- `components/organisms/`: pruebas de renderizado y comportamiento de
  componentes.
- `pages/` y `App`: pruebas de integración de páginas, servicios y
  navegación.

---

## Integración Backend Mock (REST y GraphQL)

Ambos servicios son interceptados por **MSW** mediante
`src/mocks/handlers.js`.

### 1. API REST --- Listado de destinos

- **Endpoint:** `GET /api/destinos`
- **Consumido desde:** `src/services/destinosService.js` y
  `src/hooks/useDestinos.js`
- **Propósito:** Obtener el catálogo de destinos turísticos y entregar
  los datos necesarios para la búsqueda y el filtrado.

### 2. API GraphQL --- Vuelos y hoteles por destino

- **Endpoint:** `POST /graphql`
- **Operación:** `GetOpcionesDestino`
- **Consumido desde:** `src/hooks/useDetalleDestino.js` mediante
  `useQuery` de Apollo Client
- **Propósito:** Consultar la información del destino seleccionado,
  sus vuelos y hoteles, junto con sus precios y disponibilidad.

---

## Pruebas automatizadas (Semana 6)

Se incorporó una suite de pruebas automatizadas utilizando **Vitest**,
**React Testing Library (RTL)** y **Mock Service Worker (MSW)**
(`msw/node`). Las pruebas permiten validar la lógica de negocio, el
renderizado de componentes, las interacciones de usuario y la
integración con las APIs simuladas REST y GraphQL.

### Comandos de prueba

---

Comando Descripción

---

`npm test` Ejecuta todas las pruebas una sola
vez.

`npm run test:watch` Ejecuta las pruebas en modo
interactivo al detectar cambios.

`npm run test:coverage` Ejecuta la suite y genera el
informe de cobertura en consola y
en `coverage/index.html`.

---

### Detalle de la suite de pruebas

**Resultado: 7 archivos de prueba y 15 pruebas en total.**

---

Archivo Tipo Comportamiento verificado

---

`src/utils/formatters.test.js` Unitaria Formateo de moneda USD (`es-CL`) y cálculo de noches,
incluyendo fechas iguales o invertidas.

`src/services/destinosService.test.js` Unitaria / MSW Consumo del endpoint REST `/api/destinos` y manejo de
errores HTTP 500.

`src/components/organisms/DestinationCard.test.jsx` Unitaria / RTL Renderizado de imagen, datos del destino, actividades
populares y enlace al detalle.

`src/components/organisms/HotelCard.test.jsx` Unitaria / RTL Selección de hotel disponible (`onSeleccionar`), estado
seleccionado y botón deshabilitado sin cupo.

`src/pages/Destinos.test.jsx` Integración / RTL + MSW Estado de carga REST, filtrado por región, búsqueda por
actividad, estado sin resultados y manejo de error de
red.

`src/pages/DetalleDestino.test.jsx` Integración / RTL + MSW Consulta GraphQL (`GetOpcionesDestino`), filtro de
opciones disponibles, selección de vuelo y hotel,
cálculo del total estimado, limpieza del plan y destino
inexistente.

`src/App.test.jsx` Integración Navegación
`Inicio → Destinos (REST) → DetalleDestino (GraphQL)` y
renderizado de página 404.

---

### Resultados de cobertura

Los resultados obtenidos al ejecutar `npm run test:coverage` superan el
mínimo requerido del 50 % en las métricas indicadas.

Métrica Mínimo requerido Cobertura obtenida

---

Sentencias (`Stmts`) 50 % **94,40 %**
Funciones (`Funcs`) 50 % **96,42 %**
Líneas (`Lines`) 50 % **95,41 %**
Ramas (`Branch`) --- **89,18 %**

El informe detallado de cobertura queda disponible en
`coverage/index.html` después de ejecutar el comando correspondiente.

---

## Rutas de la aplicación

---

Ruta Vista Descripción

---

`/#/` `Inicio` Página de bienvenida y
acceso directo al
explorador de destinos.

`/#/destinos` `Destinos` Listado de destinos
desde REST con barra de
búsqueda y filtro por
región.

`/#/destinos/:destinoId` `DetalleDestino` Consulta GraphQL de
vuelos, hoteles,
fechas, disponibilidad
y resumen del viaje.

`/#/*` `PaginaNoEncontrada` Página de error 404
para rutas
inexistentes.

---

---

## Instalación y ejecución local

1.  **Clonar el repositorio:**

    ```bash
    git clone https://github.com/Johanromanque/agencia-graphql
    cd agencia-graphql
    ```

2.  **Instalar dependencias:**

    ```bash
    npm install
    ```

3.  **Ejecutar en modo desarrollo:**

    ```bash
    npm run dev
    ```

    Abrir en el navegador la URL indicada por Vite (por defecto
    `http://localhost:5173`).

4.  **Ejecutar las pruebas:**

    ```bash
    npm test
    ```

5.  **Generar el informe de cobertura:**

    ```bash
    npm run test:coverage
    ```

    Abrir `coverage/index.html` para consultar el detalle de cobertura.

6.  **Compilar para producción:**

    ```bash
    npm run build
    ```

7.  **Desplegar en GitHub Pages:**

    ```bash
    npm run deploy
    ```

---

## Pruebas en navegadores y responsividad

Se mantiene la verificación funcional de la aplicación en navegadores y
distintas resoluciones. También se pueden comprobar las solicitudes REST
y GraphQL desde la pestaña _Network_ de las herramientas de desarrollo
del navegador.

---

Navegador Carga REST Consulta GraphQL Navegación Diseño
(`/api/destinos`) (`GetOpcionesDestino`) React Router responsivo

---

Google OK OK OK OK
Chrome

Microsoft OK OK OK OK
Edge

Mozilla OK OK OK OK
Firefox

---

---

## Autor

- **Estudiante:** Johan Romanque
- **Asignatura:** Desarrollo Frontend II (`PFY2202`) --- Duoc UC
  Online
- **Actividad:** Semana 6 --- Pruebas unitarias y de integración
