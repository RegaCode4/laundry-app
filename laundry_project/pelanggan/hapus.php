<?php
include '../config/koneksi.php';

if (!isset($_GET['id'])) {
    header('Location: index.php');
    exit;
}

$id = mysqli_real_escape_string($koneksi, $_GET['id']);

$hapus = mysqli_query(
    $koneksi,
    "DELETE FROM pelanggan WHERE id_pelanggan='$id'"
);

if ($hapus) {
    header('Location: index.php');
    exit;
} else {
    echo "Gagal hapus data";
}
