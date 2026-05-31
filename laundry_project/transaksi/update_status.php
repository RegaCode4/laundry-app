<?php
include '../config/koneksi.php';
$id = (int)$_POST['id'];
$status = mysqli_real_escape_string($koneksi, $_POST['status']);
mysqli_query($koneksi, "UPDATE transaksi SET status='$status' WHERE id_transaksi=$id");
header("Location: lihat.php?id=$id");
exit;
