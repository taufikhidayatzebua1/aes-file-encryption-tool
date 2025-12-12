from flask import Flask, render_template, request, Response
from file_encryption import encrypt_file_in_memory, decrypt_file_in_memory
from flaskwebgui import FlaskUI

app = Flask(__name__)


def return_file_as_response(data, filename):
    response = Response(data)
    response.headers['Content-Disposition'] = f'attachment; filename="{filename}"'
    return response


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/encrypt', methods=['POST'])
def encrypt():
    password = request.form['password']
    file = request.files['file']

    if file and password:
        encrypted_data = encrypt_file_in_memory(file, password)
        filename = file.filename.rsplit('.', 1)[0]
        filename_extension = file.filename.rsplit('.', 1)[-1]
        return return_file_as_response(encrypted_data, "(Enc)" + " " + filename + "." + filename_extension)

    return 'Gagal mengenkripsi file.'


@app.route('/decrypt', methods=['POST'])
def decrypt():
    password = request.form['password']
    file = request.files['file']

    if file and password:
        decrypted_data = decrypt_file_in_memory(file, password)
        filename = file.filename.replace("(Enc)", "")
        filename = filename.rsplit('.', 1)[0]
        filename_extension = file.filename.rsplit('.', 1)[-1]
        return return_file_as_response(decrypted_data, "(Dec)" + " " + filename + '.' + filename_extension)

    return 'Gagal mendekripsi file.'


if __name__ == '__main__':
    # app.run(debug=True)
    ui = FlaskUI(app=app, server="flask", width=800, height=600)

    app.secret_key = 'supersecretkey'
    ui.run()
