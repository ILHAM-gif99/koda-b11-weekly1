# Aplikasi Kasir CLI

Aplikasi pemesanan makanan menggunakan CLI

## Fitur

- Dashboard
- Cart
- Checkout
- History Order
- Logout

## Algoritma Program

1. Mulai
2. Tampilkan daftar dashboard menu, keranjang, riwayat, keluar
3. Minta pengguna memilih daftar dashboard
4. Jika pengguna memilih menu, maka
   - Tampilkan daftar kategori
   - Minta pengguna memilih dari daftar kategori
   - Tampilkan daftar menu dari kategori yg di pilih
   - Minta pengguna memilih dari daftar menu dan jumlah
   - setelah selesai menu yg dipilih akan masuk ke keranjang
   - Tampilkan daftar pilihan berupa Dashboard, cart dan order again
   - jika pengguna memilih dashboard maka akan kembali ke tampilan awal
   - jika pengguna memilih cart maka akan ke bagian cart/keranjang
   - jika pengguna memilih order again maka akan ke bagian menu
5. Jika pengguna memilih keranjang, maka
   - Tampilkan daftar menu yg di pesan
   - jika belum ada maka tampilkan pesan bahwa keranjang kosong
   - Tampilkan daftar pilihan berupa dashboard, pesan lagi, chceckout
   - Minta pengguna memilih
   - jika memilih dashboard maka akan kembali ke tampilan awal
   - jika memilih pesan lagi maka akan ke tampilan menu
   - jika memilih checkout maka keranjang akan di kosongkan dan menampilkan pesan berhasil dan kembali ke tampilan awal
6. Jika pengguna memilih riwayat, maka
   - Tampilkan daftar riwayat pemesanan yg sudah di checkout
   - jika belum ada maka tampilkan pesan bahwa riwayat kosong
   - Tampilkan daftar pilihan berupa dashboard, pesan
   - Minta pengguna memilih
   - jika memilih dashboard maka akan kembali ke tampilan awal
   - jika memilih pesan maka akan ke tampilan menu
7. Jika pengguna memilih keluar maka akan di tampilkan pesan terimakasih dan program selesai
8. selesai

## FLowchart

```mermaid

flowchart TB

start((START))
tampilkan-dash[/1. MENU 2. CART 3. RIWAYAT 4. KELUAR/]
input-menu[/PILIH:/]
pilih-dash-menu{1?}
pilih-dash-cart{2?}
pilih-dash-riwayat{3?}
pilih-dash-keluar{4?}
kategori[/KATEGORI/]
pilih-kategori[/PILIH KATEGORI:/]
menu[/TAMPILKAN DAFTAR MENU/]
pilih-menu[/PILIH MENU:/]
input-jumlah[/JUMLAH:/]
output-pesan-menu[/PESANAN MASUK CART/]
tampilkan-pilihan-menu[/1. DASHBOARD 2. CART 3. ORDER AGAIN/]
pilih-menu-1{1?}
pilih-menu-2{2?}
pilih-menu-3{3?}
tampilkan-cart[/TAMPILKAN DAFTAR CART/]
cart-kosong{CART KOSONG?}
pesan-cart-kosong[/CART KOSONG/]
pilihan-cart[/1. DASHBOARD 2. PESAN LAGI 3. CHECKOUT/]
pilih-cart-1{1?}
pilih-cart-2{2?}
pilih-cart-3{3?}
checkout[PROSES CHECKOUT]
simpan-history[SIMPAN PESANAN KE HISTORY]
kosongkan-cart[KOSONGKAN CART]
pesan-checkout[/CHECKOUT BERHASIL/]
tampilkan-history[/TAMPILKAN RIWAYAT ORDER/]
history-kosong{HISTORY KOSONG?}
pesan-history-kosong[/HISTORY KOSONG/]
pilihan-history[/1. DASHBOARD 2. PESAN/]
pilih-history-1{1?}
pilih-history-2{2?}
pesan-terimakasih[/TERIMA KASIH/]
selesai((END))

start-->tampilkan-dash
tampilkan-dash-->input-menu
input-menu-->pilih-dash-menu
pilih-dash-menu--TRUE-->kategori
pilih-dash-menu--FALSE-->pilih-dash-cart
pilih-dash-cart--TRUE-->tampilkan-cart
pilih-dash-cart--FALSE-->pilih-dash-riwayat
pilih-dash-riwayat--TRUE-->tampilkan-history
pilih-dash-riwayat--FALSE-->pilih-dash-keluar
pilih-dash-keluar--TRUE-->pesan-terimakasih
pesan-terimakasih-->selesai
pilih-dash-keluar--FALSE-->tampilkan-dash
kategori-->pilih-kategori
pilih-kategori-->menu
menu-->pilih-menu
pilih-menu-->input-jumlah
input-jumlah-->output-pesan-menu
output-pesan-menu-->tampilkan-pilihan-menu
tampilkan-pilihan-menu-->pilih-menu-1
pilih-menu-1--TRUE-->tampilkan-dash
pilih-menu-1--FALSE-->pilih-menu-2
pilih-menu-2--TRUE-->tampilkan-cart
pilih-menu-2--FALSE-->pilih-menu-3
pilih-menu-3--TRUE-->kategori
pilih-menu-3--FALSE-->tampilkan-dash
tampilkan-cart-->cart-kosong
cart-kosong--TRUE-->pesan-cart-kosong
cart-kosong--FALSE-->pilihan-cart
pesan-cart-kosong-->pilihan-cart
pilihan-cart-->pilih-cart-1
pilih-cart-1--TRUE-->tampilkan-dash
pilih-cart-1--FALSE-->pilih-cart-2
pilih-cart-2--TRUE-->kategori
pilih-cart-2--FALSE-->pilih-cart-3
pilih-cart-3--TRUE-->checkout
pilih-cart-3--FALSE-->tampilkan-cart
checkout-->simpan-history
simpan-history-->kosongkan-cart
kosongkan-cart-->pesan-checkout
pesan-checkout-->tampilkan-dash
tampilkan-history-->history-kosong
history-kosong--TRUE-->pesan-history-kosong
history-kosong--FALSE-->pilihan-history
pesan-history-kosong-->pilihan-history
pilihan-history-->pilih-history-1
pilih-history-1--TRUE-->tampilkan-dash
pilih-history-1--FALSE-->pilih-history-2
pilih-history-2--TRUE-->kategori
pilih-history-2--FALSE-->tampilkan-dash

```
