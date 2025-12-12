# Secure File Encryptor

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-2.0+-green.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

Aplikasi desktop berbasis web untuk mengenkripsi dan mendekripsi file menggunakan algoritma AES-256. Dibangun dengan Flask dan FlaskWebGUI untuk memberikan pengalaman desktop yang seamless.

## ✨ Fitur

- 🔒 **Enkripsi AES-256**: Menggunakan algoritma AES dalam mode EAX untuk keamanan maksimal
- 🔓 **Dekripsi File**: Kembalikan file terenkripsi ke bentuk aslinya
- 🖱️ **Drag & Drop Interface**: Upload file dengan mudah melalui drag and drop
- 🖥️ **Desktop Application**: Berjalan sebagai aplikasi desktop menggunakan FlaskWebGUI
- 🔐 **Password Protection**: Enkripsi berbasis password dengan PBKDF2 key derivation
- 📁 **Support Semua Jenis File**: Dapat mengenkripsi file dengan format apapun
- ⚡ **In-Memory Processing**: File diproses di memori tanpa perlu menyimpan sementara

## 🛠️ Teknologi

- **Backend**: Flask (Python Web Framework)
- **Desktop GUI**: FlaskWebGUI
- **Enkripsi**: PyCryptodome (AES-256)
- **Frontend**: HTML5, CSS3, JavaScript
- **Key Derivation**: PBKDF2-HMAC-SHA256

## 📋 Persyaratan Sistem

- Python 3.8 atau lebih tinggi
- Windows/Linux/MacOS
- 100MB ruang disk kosong

## 🚀 Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/username/secure-file-encryptor.git
cd secure-file-encryptor
```

### 2. Buat Virtual Environment (Opsional tapi Disarankan)

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Linux/MacOS:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

## 💻 Cara Penggunaan

### Menjalankan Aplikasi

**Cara 1: Melalui Python**
```bash
python app.py
```

**Cara 2: Melalui Batch File (Windows)**
```bash
run.bat
```

### Mengenkripsi File

1. Klik tab **"Encrypt"** atau tombol **"Enkripsi"**
2. Drag & drop file yang ingin dienkripsi atau klik area upload untuk memilih file
3. Masukkan password
4. Konfirmasi password
5. Klik tombol **"Enkripsi"**
6. File terenkripsi akan otomatis terdownload dengan prefix "(Enc)"

### Mendekripsi File

1. Klik tab **"Decrypt"** atau tombol **"Dekripsi"**
2. Drag & drop file terenkripsi atau klik area upload untuk memilih file
3. Masukkan password yang sama saat enkripsi
4. Klik tombol **"Dekripsi"**
5. File asli akan otomatis terdownload dengan prefix "(Dec)"

## 🔐 Keamanan

### Algoritma Enkripsi

- **AES-256**: Advanced Encryption Standard dengan kunci 256-bit
- **Mode EAX**: Authenticated encryption mode yang memberikan confidentiality dan authenticity
- **PBKDF2**: Password-Based Key Derivation Function 2 dengan 100,000 iterasi
- **SHA-256**: Secure hashing algorithm untuk key derivation
- **Random Salt**: Setiap enkripsi menggunakan salt unik 16-byte

### Best Practices

⚠️ **Penting:**
- Gunakan password yang kuat (minimal 12 karakter, kombinasi huruf besar/kecil, angka, dan simbol)
- Simpan password dengan aman - jika password hilang, file tidak dapat didekripsi
- Jangan share file terenkripsi dan password melalui saluran yang sama
- Backup file asli sebelum enkripsi untuk berjaga-jaga

## 📁 Struktur Proyek

```
secure-file-encryptor/
│
├── app.py                      # Main Flask application
├── file_encryption.py          # Modul enkripsi dan dekripsi
├── requirements.txt            # Python dependencies
├── run.bat                     # Batch file untuk menjalankan aplikasi (Windows)
├── README.md                   # Dokumentasi proyek
├── .gitignore                  # Git ignore file
│
├── static/
│   ├── css/
│   │   └── styles.css          # Stylesheet utama
│   ├── img/                    # Folder untuk gambar
│   │   ├── favicon.ico
│   │   ├── img1.svg
│   │   └── img2.svg
│   └── js/
│       └── app.js              # JavaScript untuk interaksi UI
│
└── templates/
    └── index.html              # Template HTML utama
```

## 🔧 Konfigurasi

### Mengubah Port dan Window Size

Edit file `app.py`:

```python
ui = FlaskUI(app=app, server="flask", width=800, height=600, port=5000)
```

### Mengubah Jumlah Iterasi PBKDF2

Edit file `file_encryption.py`:

```python
kunci = hashlib.pbkdf2_hmac('sha256', password, salt, 100000, 32)
#                                                   ^^^^^^
#                                            Ubah nilai ini
```

## 🐛 Troubleshooting

### Error: Module tidak ditemukan
```bash
pip install -r requirements.txt --upgrade
```

### Aplikasi tidak membuka
- Pastikan port 5000 tidak digunakan aplikasi lain
- Jalankan sebagai administrator (Windows)
- Periksa firewall settings

### Password salah saat dekripsi
- Pastikan password 100% sama dengan saat enkripsi
- Perhatikan huruf besar/kecil (case-sensitive)
- Pastikan file adalah hasil enkripsi dari aplikasi ini

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan:

1. Fork repository ini
2. Buat branch fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👨‍💻 Developer

**Taufik Hidayat Zebua**

---

## ⚖️ Disclaimer

Aplikasi ini dibuat untuk tujuan edukasi dalam mata kuliah Etika dan Keamanan Informasi. Gunakan dengan bijak dan bertanggung jawab. Developer tidak bertanggung jawab atas penyalahgunaan aplikasi ini.

## 📚 Referensi

- [PyCryptodome Documentation](https://pycryptodome.readthedocs.io/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [AES Encryption Standard](https://en.wikipedia.org/wiki/Advanced_Encryption_Standard)
- [PBKDF2 Specification](https://tools.ietf.org/html/rfc2898)

---

**⭐ Jika project ini bermanfaat, jangan lupa berikan star!**
