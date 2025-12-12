from Crypto.Cipher import AES
from Crypto.Random import get_random_bytes
from Crypto.Protocol.KDF import PBKDF2
import hashlib


def generate_key_from_password(password, salt):
    kunci = hashlib.pbkdf2_hmac('sha256', password, salt, 100000, 32)
    return kunci


def encrypt_file_in_memory(file, password):
    password = password.encode()
    salt = get_random_bytes(16)
    kunci = generate_key_from_password(password, salt)
    cipher = AES.new(kunci, AES.MODE_EAX)

    file_data = file.read()
    cipher_text, tag = cipher.encrypt_and_digest(file_data)

    encrypted_data = salt + cipher.nonce + cipher_text + tag

    return encrypted_data


def decrypt_file_in_memory(file, password):
    password = password.encode()
    data = file.read()

    salt = data[:16]
    nonce = data[16:32]
    cipher_text = data[32:-16]
    tag = data[-16:]

    kunci = generate_key_from_password(password, salt)
    cipher = AES.new(kunci, AES.MODE_EAX, nonce=nonce)
    decrypted_data = cipher.decrypt(cipher_text)

    return decrypted_data
