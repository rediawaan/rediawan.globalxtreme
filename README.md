# Website Sales GlobalXtreme

Website statis responsif untuk promosi dan pengajuan pemasangan internet GlobalXtreme.

## Menjalankan website

Buka `index.html` pada browser. Untuk penggunaan penuh, unggah seluruh folder ke hosting agar file CSS, JavaScript, gambar, dan peta dapat dimuat dengan benar.

## Mengganti foto sales

Ganti file berikut dengan foto sales Anda menggunakan nama yang sama:

`assets/sales-photo.jpg`

## Mengganti data sales

Buka `script.js`, lalu ubah bagian `SITE_CONFIG`:

```js
const SITE_CONFIG = {
  salesName: "Nama Sales Anda",
  whatsappNumber: "6287733340006",
  phoneDisplay: "0877-3334-0006",
  serviceAreaId: "Area layanan GlobalXtreme",
  serviceAreaEn: "GlobalXtreme service area",
  googleMapsApiKey: "GANTI_API_KEY_GOOGLE_MAPS_ANDA"
};
```

Nomor `whatsappNumber` memakai format kode negara tanpa tanda `+`.

## Google Maps dan alamat otomatis

Website ini sudah disiapkan untuk:

- tampilan peta gaya Google Maps;
- pencarian alamat/lokasi;
- reverse geocoding (titik peta otomatis mengisi kolom **Installation Address**);
- pengisian link Google Maps otomatis.

Agar fitur tersebut aktif penuh, isi `googleMapsApiKey` dengan API key milik Anda dari Google Maps Platform.

Layanan/API yang disarankan aktif:

- **Maps JavaScript API**
- **Places API**
- **Geocoding API**

Jika API key belum diisi, website tetap menampilkan peta fallback agar form masih bisa dipakai.

## Fitur lokasi

Pelanggan dapat:

- mengizinkan browser memakai lokasi perangkat saat ini;
- menekan tombol **Gunakan lokasi saat ini**;
- mencari lokasi melalui kolom pencarian;
- menekan peta atau menggeser pin untuk menyesuaikan titik;
- menempel link Google Maps secara manual.

Fitur lokasi otomatis sebaiknya dijalankan pada website dengan HTTPS. Jika izin lokasi ditolak, pelanggan tetap dapat menentukan titik secara manual pada peta.

## Mengganti gambar hero slideshow

Empat gambar hero berada di folder `assets`:

- `hero-slide-1.webp`
- `hero-slide-2.webp`
- `hero-slide-3.webp`
- `hero-slide-4.webp`

Ganti file tersebut menggunakan nama yang sama. Gambar akan berganti otomatis setiap 3 detik.
