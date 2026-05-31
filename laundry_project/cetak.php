<?php
// cetak.php - Nota cetak untuk transaksi laundry
include 'config/koneksi.php';

//PENGAMANAN & VALIDASI INPUT ID
//Pengecekan apakah 'id' ada dan merupakan bilangan bulat positif
if (!isset($_GET['id']) || (int)$_GET['id'] <= 0) {
    die("Error: Parameter ID transaksi tidak valid atau tidak ditemukan. Harap akses melalui detail transaksi.");
}

//Mengambil dan membersihkan ID
$id = (int)$_GET['id'];
$k = $koneksi;

//INFORMASI LAUNDRY (Dapat disesuaikan atau diambil dari tabel konfigurasi)
$nama_laundry = "JAYA LAUNDRY PADANG";
$alamat_laundry = "Jl. Contoh No. 123, Padang, Sumatera Barat";
$kontak_laundry = "Telp: 0851-2345-6789";


//PROSES DATA MENGGUNAKAN PREPARED STATEMENTS (KEAMANAN SQL INJECTION)

//Ambil data Transaksi Utama
$stmt_t = mysqli_prepare($k, "SELECT t.*, p.nama as pelanggan, p.alamat as alamat_pelanggan FROM transaksi t LEFT JOIN pelanggan p ON t.id_pelanggan=p.id_pelanggan WHERE t.id_transaksi=?");
mysqli_stmt_bind_param($stmt_t, 'i', $id);
mysqli_stmt_execute($stmt_t);
$result_t = mysqli_stmt_get_result($stmt_t);
$t = mysqli_fetch_assoc($result_t);
mysqli_stmt_close($stmt_t);

//Validasi: Cek apakah transaksi ditemukan setelah pencarian
if (!$t) {
    die("Transaksi dengan ID #$id tidak ditemukan.");
}

//Ambil data Detail Transaksi
$stmt_details = mysqli_prepare($k, "SELECT d.*, l.nama_layanan FROM transaksi_detail d LEFT JOIN layanan l ON d.id_layanan=l.id_layanan WHERE d.id_transaksi=?");
mysqli_stmt_bind_param($stmt_details, 'i', $id);
mysqli_stmt_execute($stmt_details);
$details = mysqli_stmt_get_result($stmt_details);
mysqli_stmt_close($stmt_details);
?>
<!doctype html>
<html>
<head>
    <meta charset="utf-8">
    <title>Nota Transaksi #<?= $t['id_transaksi'] ?></title>
    <style>
        body{font-family: Arial, sans-serif; font-size: 11px; margin: 0; padding: 0;}
        .container { width: 300px; margin: 0 auto; padding: 10px; border: 1px solid #000; }
        .nota-header { text-align: center; margin-bottom: 5px; }
        .nota-header h4 { margin: 0; }
        .info-pelanggan, .info-transaksi { margin-bottom: 5px; padding: 3px 0; }
        .info-pelanggan span, .info-transaksi span { display: block; margin-bottom: 2px; }
        table { width: 100%; border-collapse: collapse; margin-top: 5px; }
        th, td { padding: 4px 2px; text-align: left; }
        .separator { border-top: 1px dashed #000; margin: 5px 0; }
        .total-section { text-align: right; padding: 5px 0; }
        .catatan { font-size: 10px; text-align: center; margin-top: 10px; }
        @media print {
            .container { border: none; }
        }
    </style>
</head>
<body onload="window.print()">

    <div class="container">
        <div class="nota-header">
            <h4><?= $nama_laundry ?></h4>
            <span><?= $alamat_laundry ?></span>
            <span><?= $kontak_laundry ?></span>
        </div>
        
        <div class="separator"></div>

        <div class="info-pelanggan">
            <span>Nota ID: #<?= $t['id_transaksi'] ?></span>
            <span>Pelanggan: **<?= htmlspecialchars($t['pelanggan']) ?>**</span>
            <span>Tanggal Masuk: <?= date('d M Y H:i', strtotime($t['tanggal'])) ?></span>
        </div>

        <div class="separator"></div>

        <table>
            <thead>
                <tr>
                    <th>Layanan</th>
                    <th style="text-align: right;">Berat</th>
                    <th style="text-align: right;">Subtotal</th>
                </tr>
            </thead>
            <tbody>
            <?php $total_berat = 0; while($d = mysqli_fetch_assoc($details)): $total_berat += $d['berat']; ?>
                <tr>
                    <td><?= htmlspecialchars($d['nama_layanan']) ?></td>
                    <td style="text-align: right;"><?= number_format($d['berat'], 2, ',', '.') ?> Kg</td>
                    <td style="text-align: right;">Rp <?= number_format($d['subtotal'], 0, ',', '.') ?></td>
                </tr>
            <?php endwhile; ?>
            </tbody>
        </table>

        <div class="separator"></div>

        <div class="total-section">
            <p style="margin: 0;">Total Berat: **<?= number_format($total_berat, 2, ',', '.') ?> Kg**</p>
            <h5 style="margin: 5px 0 0 0;">TOTAL: **Rp <?= number_format($t['total'], 0, ',', '.') ?>**</h5>
        </div>
        
        <div class="separator"></div>
        
        <div class="catatan">
            <p>Terima kasih atas kunjungan Anda.<br>Barang diambil dengan nota ini.</p>
        </div>
    </div>

</body>
</html>