# Mejoras y correcciones del proyecto

## Navegación

- Añadir un nuevo elemento en el menú de navegación llamado "Inicio".
- Debe aparecer como primer elemento del menú.
- Debe hacer scroll o navegar a la sección principal de la Home.

---

## Sección Portafolio

Crear una nueva sección pública llamada "Portafolio".

### Requisitos

- Mostrar todos los proyectos almacenados en Supabase.
- Obtener los proyectos desde la base de datos.
- Mostrar:
  - Imagen
  - Nombre
  - Descripción
  - Tecnologías utilizadas
  - Botón para visitar el proyecto
- Diseño moderno y responsive.
- Utilizar cards atractivas.
- Animaciones suaves con CSS/Tailwind.
- Adaptación completa para móvil, tablet y escritorio.

---

## Ocultar acceso al login

- El botón "Iniciar sesión" no debe mostrarse en ninguna parte de la interfaz pública.
- El acceso al login solo debe ser posible mediante una URL privada.

### Ruta secreta

```txt
/mi-logincito-bonito
```

- Mantener el sistema de autenticación actual.
- Eliminar cualquier enlace visible hacia la pantalla de login.

---

## Protección adicional del Login

Antes de mostrar el formulario de Login o Registro se debe mostrar una pantalla previa de validación.

### Funcionamiento

1. Mostrar un formulario simple con:
   - Campo de texto
   - Botón "Continuar"

2. Solicitar:

```txt
Introduce la palabra secreta
```

3. La palabra válida será:

```txt
PEPINO
```

4. La palabra NO debe estar escrita directamente en el código.

5. Crear una variable cifrada u ofuscada para almacenar el valor.

Ejemplo:

```js
const SECRET_KEY = atob("UEVQSU5P");
```

o una solución equivalente.

6. Si la palabra es incorrecta:
   - Mostrar mensaje visual de error.
   - No utilizar alert().
   - No permitir acceder al login.

7. Si la palabra es correcta:
   - Mostrar el formulario de Login y Registro.
   - Mantener la sesión de validación mientras el usuario permanezca en la página.

---

## SEO

Añadir:

- title dinámico
- meta description
- etiquetas semánticas
- estructura accesible

---

## Calidad del código

- Código limpio.
- Componentes reutilizables.
- Mantener TypeScript.
- Mantener Tailwind.
- No añadir dependencias externas.
- Mantener responsive.
- Todos los textos en español.