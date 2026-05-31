<?php
$halaman = basename($_SERVER['PHP_SELF']);
function aktif($page) {
  global $halaman;
  return $halaman == $page ? 'active' : '';
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Kinclong Laundry</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons/font/bootstrap-icons.css" rel="stylesheet">
  <link href="assets/css/style.css" rel="stylesheet">
</head>
<body>

<nav class="navbar navbar-expand-lg bg-white navbar-floating px-4 py-3">
  <a class="navbar-brand fw-bold" href="index.php">Kinclong</a>

  <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navMenu">
    <span class="navbar-toggler-icon"></span>
  </button>

  <div class="collapse navbar-collapse" id="navMenu">
    <ul class="navbar-nav mx-auto gap-3">
      <li class="nav-item"><a class="nav-link <?=aktif('index.php')?> " href="index.php">Beranda</a></li>
      <li class="nav-item"><a class="nav-link <?=aktif('tentang.php')?> " href="tentang.php">Tentang</a></li>
      <li class="nav-item"><a class="nav-link <?=aktif('layanan.php')?> " href="layanan.php">Layanan</a></li>
      <li class="nav-item"><a class="nav-link <?=aktif('portal.php')?> " href="/laundry_project/customer/portal.php">Portal</a></li>
      <li class="nav-item"><a class="nav-link <?=aktif('kontak.php')?> " href="kontak.php">Hubungi Kami</a></li>
    </ul>

    <a href="/laundry_project/auth/login.php" class="btn btn-primary btn-sm rounded-pill">
      <i class="bi bi-box-arrow-in-right"></i> Login Admin
    </a>
  </div>
</nav>

<main class="container">
