# PROJECT_SPEC.md

# Aplicación para dejar de fumar

## 1. Descripción general

Este proyecto consiste en una aplicación web de acompañamiento para personas que desean dejar de fumar.

La función central es un contador en tiempo real que calcula cuánto tiempo lleva el usuario sin fumar desde la fecha y hora de su último cigarrillo.

A medida que pasa el tiempo, la aplicación desbloquea:

- Beneficios de dejar de fumar basados en evidencia científica.
- Hitos motivacionales.
- Logros personales.
- Herramientas para controlar impulsos.
- Estadísticas de progreso.
- Información sobre dinero ahorrado.
- Registro de intentos y recaídas.
- Frases motivacionales profundas y respetuosas.

La aplicación no debe limitarse a contar días. Debe funcionar como una herramienta de acompañamiento, aprendizaje y visualización del progreso.

---

## 2. Objetivo del producto

Ayudar al usuario a dejar de fumar mediante:

- Progreso visible desde los primeros minutos.
- Información científica presentada de forma responsable.
- Motivación personalizada.
- Registro de intentos anteriores.
- Identificación de patrones y desencadenantes.
- Herramientas inmediatas para superar deseos de fumar.
- Visualización del impacto económico y personal.
- Tratamiento respetuoso de las recaídas.

La aplicación debe ayudar al usuario a comprender que una recaída no borra el aprendizaje ni el tiempo acumulado de intentos anteriores.

---

## 3. Principios del producto

### 3.1 Progreso constante

El usuario debe percibir progreso incluso durante las primeras horas.

No todos los desbloqueos deben representar cambios médicos. Los eventos pueden clasificarse como:

- Médicos.
- Conductuales.
- Motivacionales.
- Logros personales.

### 3.2 Evidencia científica responsable

No se deben inventar beneficios médicos para completar espacios de tiempo.

Los beneficios científicos deben:

- Mantenerse en una fuente de datos independiente.
- Incluir una fuente o referencia.
- Diferenciarse visualmente de los mensajes motivacionales.
- Usar lenguaje prudente.

Ejemplos de lenguaje permitido:

- “Puede comenzar a mejorar”.
- “Generalmente”.
- “Se estima”.
- “En muchas personas”.
- “Durante este periodo”.

Evitar afirmaciones absolutas como:

- “Tus pulmones ya están completamente sanos”.
- “A esta hora exacta desaparece el riesgo”.
- “Tu cuerpo se recuperó por completo”.

La aplicación debe incluir un aviso indicando que no sustituye consejo, diagnóstico ni tratamiento médico profesional.

### 3.3 Recaídas sin culpabilización

La interfaz nunca debe llamar al usuario:

- Fracasado.
- Débil.
- Incapaz.
- Poco disciplinado.

Una recaída debe tratarse como un evento que aporta información para el siguiente intento.

El contador del intento actual puede reiniciarse, pero el historial debe mantenerse.

### 3.4 Privacidad

Los datos del usuario pueden incluir información sensible sobre:

- Consumo.
- Emociones.
- Recaídas.
- Desencadenantes.
- Estado de ánimo.
- Rutinas.

La aplicación debe:

- Recopilar únicamente los datos necesarios.
- Explicar para qué se usan.
- Permitir eliminarlos.
- Evitar compartirlos con terceros sin consentimiento.
- No exponer información privada en URLs o logs.

### 3.5 Mobile first

La experiencia principal debe diseñarse primero para dispositivos móviles.

La interfaz debe seguir funcionando correctamente en:

- Teléfonos.
- Tabletas.
- Computadoras de escritorio.

---

## 4. Alcance inicial

El producto mínimo viable debe incluir:

1. Configuración inicial.
2. Registro de la fecha y hora del último cigarrillo.
3. Contador en tiempo real.
4. Línea de tiempo de beneficios.
5. Próximo hito.
6. Frases motivacionales.
7. Cigarrillos evitados.
8. Dinero ahorrado.
9. Registro de impulsos.
10. Registro de recaídas.
11. Historial de intentos.
12. Mejor racha.
13. Tiempo acumulado sin fumar.
14. Persistencia local.
15. Diseño responsive.
16. Estados vacíos y manejo de errores.

---

## 5. Funciones fuera del alcance inicial

No implementar sin autorización expresa:

- Pagos.
- Suscripciones.
- Comunidad o red social.
- Chat público.
- Diagnósticos médicos.
- Inteligencia artificial generativa.
- Recomendaciones médicas personalizadas.
- Autenticación social.
- Base de datos remota.
- Panel administrativo.
- Notificaciones push.
- Aplicación móvil nativa.
- Integración con dispositivos de salud.
- Gamificación competitiva.
- Clasificaciones entre usuarios.
- Publicidad.
- Seguimiento de ubicación.

Estas funciones podrán evaluarse en fases posteriores.

---

## 6. Tecnología recomendada

### Frontend y servidor

- Next.js.
- App Router.
- TypeScript.
- React.
- Tailwind CSS.
- shadcn/ui cuando aporte valor.
- ESLint.
- Prettier si ya existe o se aprueba.
- Zod para validación cuando sea necesario.

### Persistencia inicial

Utilizar almacenamiento local durante las primeras fases.

Preferencia:

- `localStorage` mediante una capa de persistencia abstraída.
- No acceder directamente a `localStorage` desde múltiples componentes.
- Crear un repositorio o servicio para lectura y escritura.
- Preparar la arquitectura para migrar posteriormente a una base de datos.

### Persistencia futura

Después de aprobación:

- Supabase.
- PostgreSQL.
- Autenticación.
- Row Level Security.
- Migración de datos locales.

### Despliegue

- Vercel.

### Aplicación instalable

Evaluar PWA únicamente en una fase posterior.

---

## 7. Reglas de desarrollo para Cursor

Cursor debe trabajar por fases pequeñas.

No debe construir toda la aplicación de una sola vez.

Antes de realizar cambios relevantes debe:

1. Revisar el repositorio.
2. Explicar brevemente el estado actual.
3. Identificar los archivos involucrados.
4. Implementar únicamente la fase solicitada.
5. Ejecutar las validaciones disponibles.
6. Resumir los cambios.
7. Explicar cómo probarlos.
8. Detenerse y esperar aprobación.

### Reglas obligatorias

- No implementar fases futuras anticipadamente.
- No instalar dependencias innecesarias.
- No reemplazar archivos sin leerlos primero.
- No realizar `git push`.
- No crear commits salvo autorización.
- No usar `any` sin justificación.
- No duplicar lógica.
- No colocar cálculos complejos dentro de componentes visuales.
- No escribir beneficios médicos directamente en componentes.
- No mezclar persistencia con presentación.
- No crear componentes excesivamente grandes.
- No cambiar la tecnología principal sin autorización.
- No agregar autenticación ni base de datos remota todavía.
- No asumir decisiones importantes de producto sin explicarlas.
- No crear datos médicos no incluidos en una fuente revisada.

---

## 8. Arquitectura sugerida

La estructura puede adaptarse al repositorio existente.

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── onboarding/
│   │   └── page.tsx
│   ├── timeline/
│   │   └── page.tsx
│   ├── attempts/
│   │   └── page.tsx
│   ├── cravings/
│   │   └── page.tsx
│   └── settings/
│       └── page.tsx
│
├── components/
│   ├── ui/
│   ├── counter/
│   ├── milestones/
│   ├── attempts/
│   ├── cravings/
│   ├── statistics/
│   └── layout/
│
├── features/
│   ├── quit-attempt/
│   ├── milestones/
│   ├── cravings/
│   ├── statistics/
│   └── motivation/
│
├── lib/
│   ├── dates/
│   ├── calculations/
│   ├── validation/
│   └── storage/
│
├── data/
│   ├── health-milestones.ts
│   ├── motivational-milestones.ts
│   └── motivational-quotes.ts
│
├── hooks/
│   ├── use-quit-counter.ts
│   ├── use-local-storage.ts
│   └── use-active-attempt.ts
│
├── types/
│   ├── attempt.ts
│   ├── craving.ts
│   ├── milestone.ts
│   └── profile.ts
│
└── tests/
```

No es obligatorio crear todas estas carpetas inmediatamente.

Solo deben crearse cuando la fase correspondiente las necesite.

---

## 9. Modelo de dominio

### 9.1 Perfil de consumo

```ts
export type SmokingProfile = {
  cigarettesPerDay: number;
  cigarettesPerPack: number;
  packPrice: number;
  currency: string;
  primaryReason?: string;
  createdAt: string;
  updatedAt: string;
};
```

### 9.2 Intento para dejar de fumar

```ts
export type QuitAttemptStatus = "active" | "relapsed" | "completed";

export type QuitAttempt = {
  id: string;
  startedAt: string;
  endedAt?: string;
  status: QuitAttemptStatus;
  createdAt: string;
  updatedAt: string;
};
```

### 9.3 Recaída

```ts
export type RelapseEntry = {
  id: string;
  attemptId: string;
  occurredAt: string;
  cigarettesSmoked?: number;
  trigger?: string;
  emotion?: string;
  notes?: string;
  createdAt: string;
};
```

### 9.4 Registro de impulso

```ts
export type CravingIntensity = 1 | 2 | 3 | 4 | 5;

export type CravingEntry = {
  id: string;
  attemptId: string;
  occurredAt: string;
  intensityBefore: CravingIntensity;
  intensityAfter?: CravingIntensity;
  trigger?: string;
  emotion?: string;
  strategyUsed?: string;
  notes?: string;
  createdAt: string;
};
```

### 9.5 Hito

```ts
export type MilestoneCategory =
  | "medical"
  | "behavioral"
  | "motivational"
  | "achievement";

export type Milestone = {
  id: string;
  unlockAfterSeconds: number;
  category: MilestoneCategory;
  title: string;
  description: string;
  sourceName?: string;
  sourceUrl?: string;
  disclaimer?: string;
};
```

### 9.6 Frase motivacional

```ts
export type MotivationalQuoteContext =
  | "general"
  | "morning"
  | "night"
  | "craving"
  | "relapse"
  | "new-record";

export type MotivationalQuote = {
  id: string;
  text: string;
  context: MotivationalQuoteContext[];
};
```

---

## 10. Fuente de verdad del contador

La fuente de verdad debe ser `startedAt` del intento activo.

No se debe guardar un contador incremental segundo a segundo.

El tiempo transcurrido debe calcularse mediante:

```text
fecha y hora actual - fecha y hora de inicio
```

Esto permite que el contador siga siendo correcto aunque:

- Se cierre la aplicación.
- Se recargue la página.
- El dispositivo se suspenda.
- El usuario regrese después de varios días.

### Reglas

- No aceptar fechas futuras.
- Manejar fechas inválidas.
- Utilizar timestamps ISO.
- Centralizar las funciones de fecha.
- Considerar la zona horaria del usuario.
- Evitar diferencias entre renderizado de servidor y cliente.
- No depender únicamente de `setInterval`.
- Usar `setInterval` solo para refrescar la representación visual.

---

## 11. Cálculos principales

### 11.1 Tiempo transcurrido

El contador debe mostrar:

- Días.
- Horas.
- Minutos.
- Segundos.

Ejemplo:

```text
12 días · 7 horas · 23 minutos · 15 segundos
```

### 11.2 Cigarrillos evitados

```text
cigarrillos evitados =
tiempo transcurrido en días × cigarrillos consumidos por día
```

El resultado puede contener decimales internamente, pero debe mostrarse con un criterio consistente.

Preferencia inicial:

- Mostrar el entero inferior para evitar exagerar el progreso.
- Ejemplo: `Math.floor`.

### 11.3 Costo por cigarrillo

```text
costo por cigarrillo =
precio de la cajetilla ÷ cigarrillos por cajetilla
```

### 11.4 Dinero ahorrado

```text
dinero ahorrado =
cigarrillos evitados estimados × costo por cigarrillo
```

### 11.5 Mejor racha

Debe calcularse usando la duración máxima de todos los intentos.

Para un intento activo:

```text
ahora - startedAt
```

Para un intento cerrado:

```text
endedAt - startedAt
```

### 11.6 Tiempo acumulado

Debe ser la suma de la duración de todos los intentos.

No debe confundirse con la racha actual.

---

## 12. Configuración inicial

La primera experiencia debe solicitar únicamente la información necesaria.

Campos iniciales:

- Fecha del último cigarrillo.
- Hora del último cigarrillo.
- Cigarrillos consumidos por día.
- Precio de la cajetilla.
- Cantidad de cigarrillos por cajetilla.
- Moneda.
- Motivo principal para dejar de fumar, opcional.

### Validaciones

- La fecha no puede estar en el futuro.
- Los valores numéricos deben ser positivos.
- La cantidad de cigarrillos por cajetilla no puede ser cero.
- El precio no puede ser negativo.
- La moneda debe seleccionarse de una lista controlada.
- Los mensajes de error deben ser claros.

---

## 13. Pantalla principal

La pantalla principal debe priorizar la siguiente información:

1. Tiempo sin fumar.
2. Próximo hito.
3. Progreso hacia el próximo hito.
4. Cigarrillos evitados.
5. Dinero ahorrado.
6. Frase motivacional.
7. Acceso a “Tengo ganas de fumar”.
8. Acceso a “Registrar recaída”.

### Jerarquía visual

El contador debe ser el elemento más importante.

La pantalla no debe sentirse saturada.

Debe usar:

- Espaciado amplio.
- Tarjetas simples.
- Tipografía legible.
- Contraste accesible.
- Animaciones sutiles.
- Colores tranquilos.

Evitar:

- Animaciones excesivas.
- Confeti constante.
- Colores agresivos.
- Mensajes culpabilizantes.
- Interfaces infantiles.

---

## 14. Línea de tiempo de hitos

Los hitos deben ordenarse por `unlockAfterSeconds`.

Cada hito puede estar:

- Bloqueado.
- Desbloqueado.
- En progreso.
- Próximo.

### Información visible

- Título.
- Descripción.
- Categoría.
- Tiempo requerido.
- Estado.
- Fuente cuando sea médico.
- Aviso cuando corresponda.

### Ejemplos iniciales

Los tiempos médicos deben validarse antes de considerarse definitivos.

```ts
export const initialMilestones: Milestone[] = [
  {
    id: "first-20-minutes",
    unlockAfterSeconds: 20 * 60,
    category: "medical",
    title: "Primer cambio",
    description:
      "El ritmo cardíaco y la presión arterial pueden comenzar a descender.",
    sourceName: "World Health Organization",
    sourceUrl: "SOURCE_PENDING_REVIEW",
    disclaimer:
      "Los tiempos y cambios pueden variar entre personas.",
  },
  {
    id: "first-hour",
    unlockAfterSeconds: 60 * 60,
    category: "achievement",
    title: "Primera hora",
    description:
      "Completaste tu primera hora sin fumar.",
  },
  {
    id: "twelve-hours",
    unlockAfterSeconds: 12 * 60 * 60,
    category: "medical",
    title: "Doce horas",
    description:
      "El nivel de monóxido de carbono en la sangre puede descender a valores normales.",
    sourceName: "World Health Organization",
    sourceUrl: "SOURCE_PENDING_REVIEW",
    disclaimer:
      "Los tiempos y cambios pueden variar entre personas.",
  },
  {
    id: "first-day",
    unlockAfterSeconds: 24 * 60 * 60,
    category: "achievement",
    title: "Primer día",
    description:
      "Completaste un día entero sin fumar.",
  },
];
```

No usar URLs ficticias en producción.

Las fuentes deben revisarse antes del lanzamiento.

---

## 15. Frases motivacionales

Las frases deben almacenarse fuera de los componentes.

Ejemplos:

```ts
export const motivationalQuotes: MotivationalQuote[] = [
  {
    id: "quote-001",
    text: "No estás empezando desde cero. Estás empezando con experiencia.",
    context: ["general", "relapse"],
  },
  {
    id: "quote-002",
    text: "No necesitas ganar para siempre. Solo necesitas ganar este momento.",
    context: ["general", "craving"],
  },
  {
    id: "quote-003",
    text: "Tu contador mide tiempo, pero tu decisión está construyendo identidad.",
    context: ["general", "new-record"],
  },
  {
    id: "quote-004",
    text: "Hoy no tienes que resolver toda tu vida. Solo proteger la siguiente decisión.",
    context: ["general", "craving"],
  },
];
```

### Reglas

- No prometer curación.
- No culpabilizar.
- No usar miedo extremo.
- No usar comparaciones con otros usuarios.
- No afirmar que la fuerza de voluntad es la única solución.
- Variar según contexto.
- Evitar repetir la misma frase constantemente.

---

## 16. Registro de recaídas

Debe existir una acción visible llamada:

```text
Registrar que fumé
```

No usar como acción principal palabras como:

- Fallé.
- Perdí.
- Fracasé.

### Flujo

1. Mostrar confirmación.
2. Permitir registrar fecha y hora.
3. Cantidad de cigarrillos, opcional.
4. Desencadenante, opcional.
5. Emoción, opcional.
6. Notas, opcional.
7. Cerrar el intento activo.
8. Guardar la recaída.
9. Crear un nuevo intento desde el momento indicado.
10. Mantener todo el historial.

### Mensaje posterior sugerido

```text
Este momento no elimina lo que aprendiste.
Tu contador comienza de nuevo, pero tu progreso anterior permanece registrado.
```

### Decisión pendiente

Definir posteriormente si:

- Cada cigarrillo reinicia obligatoriamente el contador.
- El usuario puede registrar un desliz sin iniciar un nuevo intento.

Para el MVP, asumir que registrar que fumó cierra el intento y crea uno nuevo.

---

## 17. Historial de intentos

La sección debe mostrar:

- Número de intento.
- Fecha de inicio.
- Fecha de finalización.
- Duración.
- Estado.
- Motivo de cierre.
- Cantidad fumada en recaída, cuando exista.

También debe mostrar:

- Racha actual.
- Mejor racha.
- Tiempo total acumulado.
- Total de intentos.
- Fecha del primer intento.

No eliminar intentos automáticamente.

---

## 18. Herramienta para impulsos

Debe existir un botón destacado:

```text
Tengo ganas de fumar
```

### Flujo inicial

1. Preguntar intensidad del 1 al 5.
2. Preguntar qué está ocurriendo, opcional.
3. Mostrar una herramienta breve.
4. Esperar unos minutos.
5. Preguntar si la intensidad disminuyó.
6. Guardar el resultado.

### Herramientas posibles

- Respiración guiada.
- Temporizador de espera.
- Beber agua.
- Cambiar de lugar.
- Caminar.
- Escribir el motivo para dejar de fumar.
- Contactar a una persona de confianza.
- Registrar el desencadenante.

### Restricciones

La aplicación no debe presentar estas herramientas como sustituto de atención médica.

Debe evitar consejos peligrosos o afirmaciones terapéuticas no verificadas.

---

## 19. Diseño y experiencia de usuario

### Personalidad visual

- Serena.
- Moderna.
- Humana.
- Sobria.
- Esperanzadora.
- No clínica en exceso.
- No infantil.

### Posible dirección visual

- Fondos claros o neutros.
- Tonos relacionados con aire, calma y naturaleza.
- Tarjetas con bordes suaves.
- Iconografía sencilla.
- Animaciones discretas.
- Tipografía de alta legibilidad.

### Accesibilidad

- Contraste WCAG.
- Navegación por teclado.
- Labels visibles.
- Estados de foco.
- Botones con áreas táctiles adecuadas.
- No depender solo del color.
- Compatibilidad con lectores de pantalla.
- Respetar `prefers-reduced-motion`.

### Responsive

Prioridad:

1. Móvil.
2. Tableta.
3. Escritorio.

---

## 20. Navegación propuesta

Para el MVP:

- Inicio.
- Beneficios.
- Intentos.
- Impulsos.
- Configuración.

En móvil puede utilizarse navegación inferior.

En escritorio puede usarse barra lateral o superior.

No implementar navegación completa hasta aprobar la estructura visual.

---

## 21. Estados de la aplicación

La aplicación debe contemplar:

### Sin configuración

El usuario aún no ha registrado información.

### Intento activo

Existe un intento activo y el contador está funcionando.

### Sin intentos

No existe historial todavía.

### Sin conexión

La aplicación debe seguir mostrando los datos locales disponibles.

### Datos inválidos

Mostrar un mensaje recuperable.

### Persistencia no disponible

Informar si el navegador bloquea almacenamiento.

### Hidratación

Evitar mostrar datos incorrectos antes de cargar el almacenamiento local.

---

## 22. Persistencia local

Crear una capa de almacenamiento con versión.

Ejemplo conceptual:

```ts
export type AppStorage = {
  version: 1;
  profile?: SmokingProfile;
  attempts: QuitAttempt[];
  relapses: RelapseEntry[];
  cravings: CravingEntry[];
};
```

### Clave sugerida

```text
quit-smoking-app:v1
```

### Reglas

- Validar datos al leer.
- Manejar JSON corrupto.
- Mantener valores por defecto.
- No romper la app si falta un campo.
- Preparar migraciones por versión.
- Centralizar lectura, escritura y eliminación.
- No acceder a almacenamiento durante SSR.

---

## 23. Manejo de fechas

Las fechas deben guardarse como strings ISO.

Ejemplo:

```text
2026-07-16T20:30:00.000Z
```

### Reglas

- Separar almacenamiento y representación.
- Mostrar fechas en la zona horaria local.
- No guardar fechas como texto localizado.
- Evitar cálculos basados en cadenas formateadas.
- Probar cambios de día y año.
- Probar fechas alrededor de medianoche.
- Probar reinicio de la aplicación.

---

## 24. Calidad del código

### Componentes

- Pequeños y especializados.
- Reutilizables cuando tenga sentido.
- Evitar abstracciones prematuras.
- Mantener lógica de negocio fuera del JSX.

### Tipos

- Tipos explícitos para el dominio.
- Uniones discriminadas cuando aporten claridad.
- Evitar `any`.
- Validar datos externos y persistidos.

### Funciones

Las funciones de cálculo deben ser puras.

Ejemplos:

```ts
getElapsedTime(startedAt, now)
getAvoidedCigarettes(elapsedSeconds, cigarettesPerDay)
getSavedMoney(avoidedCigarettes, packPrice, cigarettesPerPack)
getAttemptDuration(attempt, now)
getBestStreak(attempts, now)
getTotalSmokeFreeTime(attempts, now)
getUnlockedMilestones(milestones, elapsedSeconds)
getNextMilestone(milestones, elapsedSeconds)
```

---

## 25. Pruebas

Priorizar pruebas para lógica crítica.

### Pruebas unitarias

- Cálculo de tiempo transcurrido.
- Fechas futuras.
- Fechas inválidas.
- Cambio de día.
- Cigarrillos evitados.
- Dinero ahorrado.
- Mejor racha.
- Tiempo acumulado.
- Hitos desbloqueados.
- Próximo hito.
- Cierre de intento.
- Creación de nuevo intento.

### Pruebas de interfaz

- Configuración inicial.
- Inicio con intento activo.
- Registro de recaída.
- Historial.
- Registro de impulso.
- Estados vacíos.
- Errores de validación.

No agregar una librería de pruebas nueva sin revisar primero el entorno.

---

## 26. Seguridad

Aunque el MVP utilice almacenamiento local:

- No usar `dangerouslySetInnerHTML` sin necesidad.
- No guardar secretos en el cliente.
- No insertar datos del usuario sin sanitización cuando corresponda.
- No registrar datos sensibles en consola.
- No exponer información personal en query parameters.
- No incluir claves privadas en variables públicas.
- Revisar dependencias antes de instalarlas.

---

## 27. Rendimiento

- Evitar renderizados cada segundo de toda la aplicación.
- Aislar el contador en un componente específico.
- Actualizar únicamente la parte necesaria.
- Memorizar cálculos costosos si llegan a existir.
- Evitar dependencias pesadas.
- Utilizar carga diferida cuando aporte valor.
- Mantener JavaScript inicial reducido.

---

## 28. Fases de desarrollo

### Fase 1: Auditoría y base

Objetivo:

- Revisar el repositorio.
- Confirmar tecnologías.
- Identificar problemas.
- Definir arquitectura.
- Crear solo estructura mínima.

No construir la interfaz completa.

### Fase 2: Lógica del contador

Objetivo:

- Funciones de fecha.
- Cálculo de tiempo.
- Hook del contador.
- Pruebas básicas.

No crear dashboard completo.

### Fase 3: Configuración inicial

Objetivo:

- Formulario inicial.
- Validación.
- Persistencia local.
- Creación del primer intento.

### Fase 4: Inicio básico

Objetivo:

- Contador.
- Fecha de inicio.
- Frase motivacional.
- Próximo hito como espacio funcional.

### Fase 5: Hitos

Objetivo:

- Modelo de datos.
- Línea de tiempo.
- Estados bloqueado y desbloqueado.
- Próximo hito.

### Fase 6: Estadísticas económicas

Objetivo:

- Cigarrillos evitados.
- Dinero ahorrado.
- Configuración editable.

### Fase 7: Recaídas

Objetivo:

- Formulario.
- Cierre de intento.
- Nuevo intento.
- Conservación del historial.

### Fase 8: Historial

Objetivo:

- Lista de intentos.
- Mejor racha.
- Tiempo acumulado.
- Detalles.

### Fase 9: Impulsos

Objetivo:

- Registro de intensidad.
- Herramienta breve.
- Resultado.
- Persistencia.

### Fase 10: Diseño visual

Objetivo:

- Sistema visual.
- Navegación.
- Responsive.
- Accesibilidad.
- Animaciones sutiles.

### Fase 11: Persistencia remota

Solo con autorización:

- Base de datos.
- Autenticación.
- Seguridad.
- Sincronización.

### Fase 12: Funciones avanzadas

Solo con autorización:

- PWA.
- Notificaciones.
- Exportación.
- Estadísticas avanzadas.
- Personalización.
- Panel administrativo.

---

## 29. Criterios de aceptación del MVP

El MVP se considera funcional cuando:

- El usuario puede registrar su último cigarrillo.
- El contador continúa correctamente después de recargar.
- No acepta una fecha futura.
- Muestra días, horas, minutos y segundos.
- Desbloquea hitos según el tiempo.
- Identifica correctamente el próximo hito.
- Calcula cigarrillos evitados.
- Calcula dinero ahorrado.
- Permite registrar una recaída.
- Reinicia el intento sin borrar el historial.
- Calcula la mejor racha.
- Calcula el tiempo acumulado.
- Permite registrar un impulso.
- Funciona correctamente en móvil.
- La interfaz no culpabiliza al usuario.
- Los hitos médicos tienen fuente y aviso.
- El usuario puede eliminar sus datos locales.
- El proyecto pasa lint y TypeScript.
- El build de producción finaliza correctamente.

---

## 30. Formato requerido para cada tarea de Cursor

Antes de modificar código, Cursor debe responder:

```text
## Estado actual

## Objetivo de esta fase

## Archivos involucrados

## Decisiones pendientes
```

Después de implementar:

```text
## Implementado

## Validaciones

## Cómo probarlo

## Riesgos o pendientes

## Próxima fase sugerida

## Esperando revisión
```

Debe detenerse después de cada fase.

---

## 31. Primera instrucción para Cursor

Al comenzar el proyecto, ejecutar únicamente la Fase 1.

Instrucción:

```text
Lee completamente PROJECT_SPEC.md.

Después inspecciona el repositorio y realiza únicamente la Fase 1: Auditoría y base.

No construyas todavía la aplicación completa.

Antes de modificar archivos, explícame:

1. Qué tecnología utiliza el proyecto.
2. Cómo está organizado.
3. Qué dependencias relevantes tiene.
4. Qué problemas técnicos o estructurales detectas.
5. Qué arquitectura mínima recomiendas.
6. Qué archivos propones crear o modificar.

Después realiza únicamente los ajustes mínimos aprobados o claramente necesarios para preparar la base.

Ejecuta las validaciones disponibles.

Al finalizar, resume lo realizado, explica cómo verificarlo y detente.
No continúes con la Fase 2.
```

---

## 32. Comandos posteriores sugeridos

### Continuar con el contador

```text
Lee PROJECT_SPEC.md y revisa el estado actual del repositorio.

Continúa únicamente con la Fase 2: Lógica del contador.

No desarrolles la pantalla principal completa.

Implementa funciones puras, tipos y el hook necesario para calcular el tiempo desde el inicio del intento.

Incluye validaciones y pruebas si el entorno ya está preparado.

Ejecuta lint, TypeScript y build cuando corresponda.

Al finalizar, detente.
```

### Continuar con configuración inicial

```text
Lee PROJECT_SPEC.md y revisa lo implementado.

Continúa únicamente con la Fase 3: Configuración inicial.

Crea una interfaz mínima para registrar la fecha y hora del último cigarrillo y los datos básicos de consumo.

Usa persistencia local mediante la capa definida en el proyecto.

No construyas todavía el dashboard completo.

Al finalizar, valida y detente.
```

---

## 33. Nombre provisional

El nombre del producto todavía no es definitivo.

Opciones provisionales:

- Respira.
- Libre.
- Sin Humo.
- Un Día Más.
- Renacer.
- Pulso Libre.
- Aire.
- Hoy No.

No utilizar un nombre definitivo en arquitectura, dominios, paquetes o variables hasta que sea aprobado.

Usar nombres internos neutrales como:

```text
quit-smoking-app
```

---

## 34. Idioma

El idioma inicial de la interfaz será español.

La arquitectura debe evitar bloquear una futura internacionalización.

No es obligatorio implementar i18n en el MVP, pero:

- Evitar texto duplicado.
- Centralizar contenido importante.
- No mezclar textos médicos con componentes.
- Preparar nombres y estructuras compatibles con traducciones futuras.

---

## 35. Restricciones finales

Cursor debe comprender que:

- Este documento es la fuente principal de especificaciones del proyecto.
- Las instrucciones más recientes del usuario tienen prioridad.
- No debe implementar todo el documento de una sola vez.
- Cada fase requiere revisión.
- Debe preservar el trabajo existente.
- Debe comunicar decisiones importantes.
- Debe mantener un alcance controlado.
- Debe priorizar seguridad, privacidad, accesibilidad y precisión.
