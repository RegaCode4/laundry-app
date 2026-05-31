<?php
if(session_status() === PHP_SESSION_NONE) session_start();
if(!isset($_SESSION['login'])) header('Location: /laundry_project/auth/login.php');
?>
<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>LaundryApp</title>
<meta name="viewport" content="width=device-width, initial-scale=1">

<!-- Bootstrap -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">

<!-- Icons -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">

<!-- Animate.css -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"/>

<style>
:root{
  --sidebar:#1e293b;
  --primary:#6366f1;
  --bg:#f4f6fb;
}

body{
  background:var(--bg);
  overflow-x:hidden;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}

/* =====================
   GLOBAL TRANSITION
===================== */
*{
  transition: all 0.45s cubic-bezier(0.4,0,0.2,1);
}

/* =====================
   ANIMATE SPEED (LAMBAT)
===================== */
.animate__animated{
  --animate-duration: 1.6s;
  --animate-delay: 0.1s;
}

/* =====================
   LAYOUT
===================== */
.app{
  display:flex;
  min-height:100vh;
}

/* =====================
   SIDEBAR
===================== */
.sidebar{
  width:250px;
  background:var(--sidebar);
  color:#fff;
  position:fixed;
  inset:0 auto 0 0;
  padding:20px 15px;
}

.sidebar h4{
  font-weight:700;
  margin-bottom:28px;
}

.sidebar a{
  display:flex;
  align-items:center;
  gap:10px;
  padding:12px 16px;
  color:#cbd5f5;
  text-decoration:none;
  border-radius:14px;
  margin-bottom:8px;
}

.sidebar a:hover,
.sidebar a.active{
  background:rgba(99,102,241,.25);
  color:#fff;
  transform: translateX(8px);
}

/* =====================
   MAIN
===================== */
.main{
  margin-left:250px;
  width:100%;
}

/* =====================
   TOPBAR
===================== */
.topbar{
  background:#fff;
  padding:16px 28px;
  box-shadow:0 12px 30px rgba(0,0,0,.08);
  display:flex;
  justify-content:space-between;
  align-items:center;
}

/* =====================
   CONTENT
===================== */
.content{
  padding:30px;
}
</style>
</head>

<body>

<div class="app">

<!-- SIDEBAR -->
<div class="sidebar animate__animated animate__fadeInLeft">
  <h4><i class="bi bi-droplet-half"></i> Kinclong Laundry</h4>

  <a href="/laundry_project/index.php">
    <i class="bi bi-speedometer2"></i> Dashboard
  </a>
  <a href="/laundry_project/pelanggan/index.php">
    <i class="bi bi-people"></i> Pelanggan
  </a>
  <a href="/laundry_project/layanan/index.php">
    <i class="bi bi-basket"></i> Layanan
  </a>
  <a href="/laundry_project/transaksi/index.php">
    <i class="bi bi-receipt"></i> Transaksi
  </a>
  <a href="/laundry_project/pembayaran/index.php">
    <i class="bi bi-cash-stack"></i> Pembayaran
  </a>
  <a href="/laundry_project/laporan/index.php">
    <i class="bi bi-graph-up"></i> Laporan
  </a>

  <?php if($_SESSION['user']['role']==='admin'): ?>
    <a href="/laundry_project/users/index.php">
      <i class="bi bi-person-gear"></i> Users
    </a>
  <?php endif; ?>
</div>

<!-- MAIN -->
<div class="main">

<!-- TOPBAR -->
<div class="topbar animate__animated animate__fadeInDown">
  <div class="fw-semibold">
    Halo, <?= htmlspecialchars($_SESSION['user']['nama']) ?>
  </div>
  <a href="/laundry_project/auth/logout.php" class="btn btn-sm btn-outline-danger">
    <i class="bi bi-box-arrow-right"></i> Logout
  </a>
</div>

<!-- CONTENT -->
<div class="content animate__animated animate__fadeInUp">
