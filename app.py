from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    """Ruta principal que muestra la calculadora"""
    return render_template('index.html')

@app.route('/pacman')
def pacman():
    """Ruta para el juego de Pacman"""
    return render_template('pacman.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    """Endpoint para realizar cálculos"""
    try:
        data = request.get_json()
        num1 = float(data.get('num1', 0))
        num2 = float(data.get('num2', 0))
        operation = data.get('operation', '')

        result = None

        if operation == '+':
            result = num1 + num2
        elif operation == '-':
            result = num1 - num2
        elif operation == '*':
            result = num1 * num2
        elif operation == '/':
            if num2 == 0:
                return jsonify({'error': 'Error: División por cero'}), 400
            result = num1 / num2
        else:
            return jsonify({'error': 'Operación no válida'}), 400

        return jsonify({'result': result})

    except ValueError:
        return jsonify({'error': 'Error: Entrada inválida'}), 400
    except Exception as e:
        return jsonify({'error': f'Error: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=False, host='0.0.0.0', port=5000)
