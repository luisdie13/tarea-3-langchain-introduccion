# Introducción a LangChain

## Objetivo de la Tarea

Este proyecto tiene como objetivo demostrar el uso práctico de **LangChain** como framework para integrar modelos de lenguaje con código reutilizable, prompts dinámicos y flujos secuenciales de procesamiento. Se implementa una aplicación en Node.js con TypeScript que analiza temas técnicos de bases de datos e inteligencia artificial, generando respuestas estructuradas en formato JSON mediante un modelo local de Ollama.

## Requisitos Previos

Antes de ejecutar este proyecto, asegúrate de tener instalado:

- **Node.js** (versión 18 o superior)
- **npm** (incluido con Node.js)
- **Ollama** (para ejecutar modelos locales)
- Un modelo descargado en Ollama (ej: llama3.2, gemma3)

Para verificar que Ollama está activo:

```bash
ollama list
```

Para descargar un modelo:

```bash
ollama pull llama3.2
```

## Instalación

1. **Clonar o descargar el repositorio:**

```bash
git clone <repository-url>
cd tarea-3-langchain-introduccion
```

2. **Instalar dependencias:**

```bash
npm install
```

3. **Configurar variables de entorno:**

Copia el archivo `.env.example` a `.env`:

```bash
cp .env.example .env
```

Edita el archivo `.env` con los valores correspondientes:

```
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2
```

## Ejecución

Para ejecutar la aplicación en modo desarrollo:

```bash
npm run dev
```

Para compilar el proyecto a JavaScript:

```bash
npm run build
```

Para ejecutar el proyecto compilado:

```bash
npm start
```

## Configuración de Ollama

1. **Inicia el servidor de Ollama:**

En Windows/Mac/Linux, ejecuta:

```bash
ollama serve
```

El servidor estará disponible en `http://localhost:11434` (puerto por defecto).

2. **Verifica que tu modelo está disponible:**

```bash
ollama list
```

3. **Ajusta las variables de entorno si es necesario:**

Si Ollama está en un puerto diferente o usas otro modelo, actualiza el archivo `.env`.

## ¿Qué es LangChain?

**LangChain** es un framework que simplifica la construcción de aplicaciones que integran modelos de lenguaje (LLM) con otras herramientas y lógica personalizada. No es un modelo de IA en sí, sino una capa de abstracción que permite:

- **Conectar componentes:** Integra modelos, prompts, bases de datos y APIs de manera modular.
- **Reutilizar código:** Define prompts, chains y esquemas una sola vez.
- **Procesar secuencialmente:** Encadena operaciones en un flujo predecible.
- **Validar y estructurar salidas:** Asegura que las respuestas cumplan con un formato específico.

## Diferencia entre Llamar Directamente a un LLM y Usar LangChain

### Sin LangChain (Enfoque Directo)

```typescript
// Llamada directa sin estructura ni reutilización
const response = await ollama.generate({
  model: "llama3.2",
  prompt: "Explain LangChain",
  stream: false
});
console.log(response.text);
```

**Problemas:**
- El prompt está hardcodeado en el código.
- No hay validación de la salida.
- Difícil de reutilizar en diferentes contextos.
- Acoplamiento fuerte entre lógica de negocio y generación de prompts.

### Con LangChain (Enfoque Modular)

```typescript
const chain = topicPrompt
  .pipe(model)
  .pipe(new StringOutputParser());

const result = await chain.invoke({
  topic: "LangChain",
  studentLevel: "intermediate",
  expectedUseCase: "structured outputs"
});
```

**Ventajas:**
- Prompts reutilizables con variables dinámicas.
- Validación automática mediante Zod.
- Componentes desacoplados y testables.
- Fácil de mantener y escalar.

## Flujo Implementado

El proyecto implementa el siguiente pipeline:

```
1. Variables de Entrada (topic, studentLevel, expectedUseCase)
        ↓
2. Prompt Template (topicPrompt.ts)
   → Inserta las variables dinámicas en una plantilla
        ↓
3. Modelo de Lenguaje (ChatOllama)
   → Genera una respuesta basada en el prompt
        ↓
4. String Output Parser
   → Extrae el texto de la respuesta del modelo
        ↓
5. JSON Parser y Validación (Zod)
   → Valida que la respuesta cumpla con el esquema esperado
        ↓
6. Respuesta Estructurada (TopicAnalysis)
   → Resultado validado listo para usar en la aplicación
```

### Estructura del Código

- **`src/config/model.ts`**: Configura y exporta la instancia de ChatOllama
- **`src/prompts/topicPrompt.ts`**: Define la plantilla de prompt reutilizable
- **`src/schemas/topicAnalysisSchema.ts`**: Define el esquema JSON esperado con Zod
- **`src/chains/topicAnalysisChain.ts`**: Construye el pipeline que conecta componentes
- **`src/index.ts`**: Punto de entrada que ejecuta la aplicación

## Ejemplo de Resultado

Cuando ejecutas `npm run dev`, obtendrás una salida similar a:

```
Starting topic analysis...

Analyzing: Introducción a LangChain
Student Level: intermediate
Use Case: building AI-powered applications with structured outputs

Please wait while the model generates the analysis...

=== TOPIC ANALYSIS RESULT ===

Title: Introducción a LangChain

Summary:
LangChain es un framework que simplifica la construcción de aplicaciones 
que integran modelos de lenguaje con herramientas, prompts y lógica personalizada...

Problem Solved:
LangChain resuelve el problema de integrar eficientemente modelos de IA 
en aplicaciones complejas sin duplicar código...

Real Use Case:
Una aplicación de soporte técnico que utiliza LangChain para generar respuestas 
estructuradas, validarlas con esquemas y enviarlas a una base de datos...

Learning Steps:
  1. Entender la diferencia entre un LLM y LangChain
  2. Aprender a crear prompts reutilizables
  3. Implementar chains básicas
  4. Validar salidas con Zod
  5. Integrar con bases de datos o APIs

Common Mistakes:
  1. Confundir LangChain con un modelo de IA
  2. Hardcodear prompts en el código
  3. No validar las salidas del modelo
  4. Ignorar la importancia de las plantillas reutilizables

=== RAW JSON OUTPUT ===

{
  "title": "Introducción a LangChain",
  "summary": "...",
  "problemSolved": "...",
  ...
}
```

## Notas Técnicas

- **Modelo Local:** El proyecto utiliza Ollama para ejecutar modelos de forma local, sin depender de APIs en la nube.
- **Validación de Datos:** Zod asegura que todas las respuestas cumplan con el esquema definido.
- **Reutilización:** Todos los componentes (prompt, modelo, schema) pueden reutilizarse en diferentes contextos.
- **TypeScript:** Proporciona type-safety y mejor experiencia de desarrollo.

## Troubleshooting

### Error: "OLLAMA_BASE_URL not accessible"

Asegúrate de que Ollama está corriendo:

```bash
ollama serve
```

### Error: "Model not found"

Descarga el modelo especificado:

```bash
ollama pull llama3.2
```

### Error: "Connection refused"

Verifica que Ollama está escuchando en el puerto correcto:

```bash
ollama list
```

## Licencia

ISC
