<?php
include '../config/koneksi.php';
header("Content-Type: application/vnd.ms-excel");
header("Content-Disposition: attachment; filename=laporan_laundry.xls");

$q = mysqli_query($koneksi,"SELECT t.id_transaksi, p.nama, t.tanggal, t.total, t.status
FROM transaksi t LEFT JOIN pelanggan p ON t.id_pelanggan=p.id_pelanggan ORDER BY t.tanggal DESC");

echo "ID\tPelanggan\tTanggal\tTotal\tStatus\n";
while($r=mysqli_fetch_assoc($q)){
  echo "$r[id_transaksi]\t$r[nama]\t$r[tanggal]\t$r[total]\t$r[status]\n";
}