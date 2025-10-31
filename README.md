# Calculadora Web

Una calculadora web clásica con interfaz visual desarrollada en Python usando Flask.

## Características

- ✨ Interfaz visual moderna y responsive
- 🔢 4 operaciones básicas: suma (+), resta (-), multiplicación (×), división (÷)
- ⌨️ Soporte para teclado
- 🎨 Diseño moderno con gradientes
- 📱 Compatible con dispositivos móviles

## Requisitos

- Python 3.7 o superior
- pip (gestor de paquetes de Python)

## Instalación

1. Clona el repositorio:
```bash
git clone <tu-repositorio>
cd calculadora
```

2. Instala las dependencias:
```bash
pip install -r requirements.txt
```

## Uso

1. Ejecuta la aplicación:
```bash
python app.py
```

2. Abre tu navegador y visita:
```
http://localhost:5000
```

## Estructura del Proyecto

```
calculadora/
├── app.py                 # Servidor Flask
├── requirements.txt       # Dependencias del proyecto
├── templates/
│   └── index.html        # Interfaz HTML
└── static/
    ├── css/
    │   └── style.css     # Estilos de la calculadora
    └── js/
        └── script.js     # Lógica JavaScript
```

## Funcionalidades

### Operaciones soportadas:
- **Suma**: 5 + 3 = 8
- **Resta**: 10 - 4 = 6
- **Multiplicación**: 6 × 7 = 42
- **División**: 20 ÷ 4 = 5

### Atajos de teclado:
- **Números (0-9)**: Ingresar números
- **Operadores (+, -, *, /)**: Operaciones
- **Enter o =**: Calcular resultado
- **Escape o C**: Limpiar pantalla
- **Backspace**: Borrar último dígito
- **( )**: Paréntesis para operaciones complejas

## Tecnologías utilizadas

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript
- **Estilo**: CSS Grid y Flexbox

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.
