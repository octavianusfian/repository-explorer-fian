# Repository Explorer

Web app sederhana untuk mencari repository GitHub menggunakan GitHub REST API.

## Menjalankan Project

```bash
git clone <repository-url>
cd repository-explorer
npm install
npm run dev
```

Buka URL yang ditampilkan oleh Vite, biasanya:

```text
http://localhost:5173
```

## Keputusan Teknis

* **Vite** digunakan karena setup sederhana dan development server cepat.
* **Zustand** digunakan untuk mengelola state pencarian, filter, pagination, loading, dan error dengan boilerplate yang minimal.
* Search menggunakan **debounce 500ms** agar tidak mengirim request API pada setiap ketikan.
* Menggunakan **AbortController** untuk membatalkan request lama yang sudah tidak relevan.
* Saya memilih **pagination** dibanding infinite scroll karena lebih sederhana dan jumlah request lebih mudah dikontrol.
* GitHub API diakses langsung dari frontend karena hanya menggunakan data publik. Trade-off-nya adalah rate limit API lebih terbatas.

## Jika Memiliki Waktu Lebih

Beberapa hal yang ingin saya tambahkan:

* Automated testing dengan Vitest dan React Testing Library.
* Caching API menggunakan TanStack Query.
* Search history atau favorite repository.
* Error handling yang lebih detail.
* Informasi tambahan seperti contributors dan repository languages.

## Waktu Pengerjaan

Perkiraan waktu yang dihabiskan untuk project ini sekitar **±5 jam**, termasuk development, debugging, responsive styling, dan dokumentasi.

## Tech Stack

React, JavaScript, Vite, Tailwind CSS, Zustand, React Router, dan GitHub REST API.
