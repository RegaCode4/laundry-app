<?php
session_start();
if (isset($_SESSION['login'])) {
    header('Location: ../index.php');
    exit;
}

include '../config/koneksi.php';

$err = null;

if (isset($_POST['login'])) {
    $username = mysqli_real_escape_string($koneksi, $_POST['username']);
    $password = $_POST['password'];

    $q = mysqli_query($koneksi, "SELECT * FROM user WHERE username='$username' LIMIT 1");

    if ($r = mysqli_fetch_assoc($q)) {
        if (password_verify($password, $r['password'])) {
            $_SESSION['login'] = true;
            $_SESSION['user']  = $r;
            header('Location: ../index.php');
            exit;
        }
    }

    $err = "Username atau password salah.";
}
?>
<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Login | LaundryApp</title>

<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">

<style>
body{
  background:linear-gradient(135deg,#4e73df,#1cc88a);
  min-height:100vh;
}

.login-card{
  border-radius:18px;
  padding:30px;
  animation:fadeUp .5s ease;
}

@keyframes fadeUp{
  from{opacity:0;transform:translateY(20px)}
  to{opacity:1;transform:translateY(0)}
}

.logo{
  width:90px;
  height:90px;
  border-radius:50%;
  margin:auto;
  display:flex;
  align-items:center;
  justify-content:center;
  background:#fff;
  color:#4e73df;
  font-size:40px;
  box-shadow:0 4px 15px rgba(0,0,0,.25);
}

.toggle-pass{
  cursor:pointer;
}

.shake{
  animation:shake .3s;
}

@keyframes shake{
  0%{transform:translateX(0)}
  25%{transform:translateX(-5px)}
  50%{transform:translateX(5px)}
  75%{transform:translateX(-5px)}
  100%{transform:translateX(0)}
}
</style>
</head>
<body>

<div class="container d-flex justify-content-center align-items-center" style="min-height:100vh;">
  <div class="col-md-4">
    <div class="card shadow login-card <?= $err ? 'shake' : '' ?>">

      <div class="logo mb-3">
        <i class="bi bi-droplet-half"></i>
      </div>

      <h4 class="text-center fw-bold">Kinclong Laundry</h4>
  

      <?php if($err): ?>
      <div class="alert alert-danger text-center">
        <?= htmlspecialchars($err) ?>
      </div>
      <?php endif; ?>

      <form method="post">
        <div class="mb-3">
          <input type="text" name="username" class="form-control form-control-lg" placeholder="Username" required autofocus>
        </div>

        <div class="input-group mb-3">
          <input type="password" name="password" id="password" class="form-control form-control-lg" placeholder="Password" required>
          <span class="input-group-text toggle-pass" onclick="togglePass()">
            <i class="bi bi-eye"></i>
          </span>
        </div>

        <button class="btn btn-primary w-100 btn-lg" name="login" onclick="this.innerHTML='Loading...';">
          <i class="bi bi-box-arrow-in-right"></i> Masuk
        </button>
      </form>

      <div class="text-center text-muted mt-3">
        <a href="/laundry_project/cust/index.php" class="btn btn-outline-secondary w-100">
          <i class="bi bi-arrow-left-circle"></i> Kembali ke Beranda Pelanggan
        </a>
      </div>
    </div>
  </div>
</div>

<script>
function togglePass(){
  const p = document.getElementById('password');
  p.type = p.type === 'password' ? 'text' : 'password';
}
</script>

</body>
</html>
