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

## Despliegue en la Web

Puedes desplegar esta aplicación en varias plataformas gratuitas:

### 1. **Render** (Recomendado - Gratis)
1. Crea una cuenta en [render.com](https://render.com)
2. Conecta tu repositorio de GitHub
3. Crea un nuevo "Web Service"
4. Configura:
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn app:app`
5. Agrega `gunicorn` a requirements.txt
6. Click "Deploy"

### 2. **Railway** (Gratis con créditos)
1. Crea una cuenta en [railway.app](https://railway.app)
2. Conecta tu repositorio de GitHub
3. Railway detectará automáticamente Flask
4. Haz click en "Deploy"

### 3. **PythonAnywhere** (Gratis)
1. Crea una cuenta en [pythonanywhere.com](https://www.pythonanywhere.com)
2. Sube tus archivos
3. Configura una aplicación web Flask
4. Especifica el archivo `app.py`

### 4. **Heroku** (Requiere tarjeta de crédito)
1. Crea cuenta en [heroku.com](https://heroku.com)
2. Instala Heroku CLI
3. Crea `Procfile` con: `web: gunicorn app:app`
4. Ejecuta:
   ```bash
   heroku create
   git push heroku main
   ```

### Preparar para despliegue con Gunicorn:
```bash
echo "gunicorn==21.2.0" >> requirements.txt
```

Luego modifica `app.py` (última línea):
```python
if __name__ == '__main__':
    app.run(debug=False, host='0.0.0.0', port=5000)
```

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.
