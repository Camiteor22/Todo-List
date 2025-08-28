# 📝 Todo List - Aplicación de Gestión de Tareas

Una aplicación moderna y funcional para gestionar tareas diarias, desarrollada con React y Vite.

## ✨ Características

- ✅ **Agregar tareas** con validación de entrada
- 🔄 **Marcar tareas como completadas** con checkbox interactivo
- 🗑️ **Eliminar tareas** con confirmación
- 🔍 **Sistema de filtros** (Todas, Pendientes, Completadas)
- 📊 **Estadísticas en tiempo real** (Total, Pendientes, Completadas)
- 📱 **Diseño responsive** para todos los dispositivos
- 🎨 **Interfaz moderna** con gradientes y animaciones
- ⚡ **Rendimiento optimizado** con React hooks

## 🚀 Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **Vite** - Herramienta de construcción rápida
- **CSS3** - Estilos modernos con gradientes y transiciones
- **PropTypes** - Validación de tipos de props
- **Hooks** - useState para gestión de estado

## 📦 Instalación

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/todo-list.git
   cd todo-list
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

## 🏗️ Estructura del Proyecto

```
todo-list/
├── src/
│   ├── componets/
│   │   ├── TodoForm.jsx      # Formulario para agregar tareas
│   │   ├── TodoItem.jsx      # Elemento individual de tarea
│   │   └── TodoList.jsx      # Lista de tareas
│   ├── app.jsx               # Componente principal
│   ├── index.css             # Estilos globales
│   └── main.js               # Punto de entrada
├── public/                   # Archivos estáticos
├── package.json              # Dependencias y scripts
└── README.md                 # Este archivo
```

## 🎯 Funcionalidades Implementadas

### Gestión de Tareas
- **Crear**: Agregar nuevas tareas con validación
- **Leer**: Visualizar lista de tareas con filtros
- **Actualizar**: Marcar tareas como completadas
- **Eliminar**: Remover tareas con confirmación

### Sistema de Filtros
- **Todas**: Muestra todas las tareas
- **Pendientes**: Solo tareas no completadas
- **Completadas**: Solo tareas finalizadas

### Estadísticas
- Contador total de tareas
- Contador de tareas pendientes
- Contador de tareas completadas

### Validaciones
- No permite tareas vacías
- Confirmación antes de eliminar
- Limpieza automática del input

## 🎨 Características de Diseño

- **Gradientes modernos** en el fondo y botones
- **Animaciones suaves** en hover y transiciones
- **Colores semánticos** para diferentes estados
- **Diseño responsive** para móviles y tablets
- **Tipografía legible** con Segoe UI
- **Sombras y bordes** para profundidad visual

## 🔧 Scripts Disponibles

```bash
npm run dev      # Ejecutar en modo desarrollo
npm run build    # Construir para producción
npm run preview  # Vista previa de la build
```

## 📱 Responsive Design

La aplicación se adapta automáticamente a diferentes tamaños de pantalla:

- **Desktop**: Layout horizontal optimizado
- **Tablet**: Ajustes de padding y márgenes
- **Móvil**: Formulario en columna, filtros adaptables

## 🚀 Despliegue

### Build para producción
```bash
npm run build
```

### Servir archivos estáticos
```bash
npm run preview
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Tu Nombre** - [tu-email@ejemplo.com](mailto:tu-email@ejemplo.com)

## 🙏 Agradecimientos

- React Team por la excelente biblioteca
- Vite por la herramienta de construcción rápida
- Comunidad de desarrolladores por el apoyo

---

⭐ **¡Si te gusta este proyecto, dale una estrella en GitHub!**

