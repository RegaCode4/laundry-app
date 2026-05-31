<?php
include '../config/koneksi.php';

$phone = isset($_POST['phone']) ? trim($_POST['phone']) : null;
$pelanggan = null;
$trans = [];

if ($phone) {
  // normalisasi input ke digit saja
  $inputDigits = preg_replace('/\D/', '', $phone);

  if ($inputDigits === '') {
    // tidak ada digit ditemukan
    $pelanggan = null;
  } else {
    // Jika user memasukkan <= 4 digit, anggap sebagai pencarian '4 digit terakhir'
    if (strlen($inputDigits) <= 4) {
      $last = $inputDigits;
      $lastEsc = mysqli_real_escape_string($koneksi, $last);
      $res = mysqli_query($koneksi, "SELECT * FROM pelanggan WHERE no_hp LIKE '%" . $lastEsc . "' ORDER BY id_pelanggan DESC");
      while ($row = mysqli_fetch_assoc($res)) {
        $rowDigits = preg_replace('/\D/', '', $row['no_hp']);
        if (substr($rowDigits, -strlen($last)) === $last) {
          $pelanggan = $row;
          break;
        }
      }
    } else {
      // Coba cocokkan nomor lengkap (setelah normalisasi)
      $found = false;
      $all = mysqli_query($koneksi, "SELECT * FROM pelanggan");
      while ($row = mysqli_fetch_assoc($all)) {
        $rowDigits = preg_replace('/\D/', '', $row['no_hp']);
        if ($rowDigits === $inputDigits) {
          $pelanggan = $row;
          $found = true;
          break;
        }
      }

      // fallback: jika tidak ditemukan, coba cocokkan berdasarkan 4 digit terakhir
      if (!$found) {
        $last = substr($inputDigits, -4);
        $lastEsc = mysqli_real_escape_string($koneksi, $last);
        $res = mysqli_query($koneksi, "SELECT * FROM pelanggan WHERE no_hp LIKE '%" . $lastEsc . "' ORDER BY id_pelanggan DESC");
        while ($row = mysqli_fetch_assoc($res)) {
          $rowDigits = preg_replace('/\D/', '', $row['no_hp']);
          if (substr($rowDigits, -4) === $last) {
            $pelanggan = $row;
            break;
          }
        }
      }
    }

    if ($pelanggan) {
      $id = (int)$pelanggan['id_pelanggan'];
      $tq = mysqli_query($koneksi, "SELECT * FROM transaksi WHERE id_pelanggan = $id ORDER BY id_transaksi DESC");
      while ($r = mysqli_fetch_assoc($tq)) $trans[] = $r;
    }
  }
}
?>
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Portal Pelanggan - LaundryApp</title>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <style>
    body{background:#f5f7fb}
    .card{border-radius:12px}
  </style>
</head>
<body>
<div class="container py-5">
  <div class="row justify-content-center">
    <div class="col-md-8">

      <div class="card p-4 mb-4 shadow-sm">
        <h4 class="mb-3">Portal Pelanggan</h4>
        <p class="text-muted">Masukkan nomor HP yang terdaftar untuk melihat transaksi Anda.</p>

        <form method="post" class="row g-2">
          <div class="col-sm-9">
            <input type="text" name="phone" class="form-control" placeholder="Nomor HP" value="<?= htmlspecialchars($phone ?? '') ?>" required>
          </div>
          <div class="col-sm-3">
            <button class="btn btn-primary w-100">Cari</button>
          </div>
        </form>
      </div>

      <div class="mb-3">
        <a href="/laundry_project/cust/index.php" class="btn btn-outline-secondary w-100">← Kembali ke Beranda Pelanggan</a>
      </div>

      <?php if($phone && !$pelanggan): ?>
        <div class="alert alert-warning">Pelanggan dengan nomor tersebut tidak ditemukan.</div>
      <?php endif; ?>

      <?php if($pelanggan): ?>
        <div class="card p-3 shadow-sm mb-3">
          <strong><?= htmlspecialchars($pelanggan['nama']) ?></strong><br>
          <small class="text-muted"><?= htmlspecialchars($pelanggan['no_hp']) ?> — <?= htmlspecialchars($pelanggan['alamat']) ?></small>
        </div>

        <div class="card p-3 shadow-sm">
          <h5>Daftar Transaksi</h5>

          <?php if(count($trans) === 0): ?>
            <div class="text-muted">Belum ada transaksi.</div>
          <?php else: ?>
            <table class="table table-striped mt-2">
              <thead class="table-dark">
                <tr><th>ID</th><th>Tanggal</th><th>Total</th><th>Status</th><th>Aksi</th></tr>
              </thead>
              <tbody>
                <?php foreach($trans as $t): ?>
                  <tr>
                    <td><?= $t['id_transaksi'] ?></td>
                    <td><?= htmlspecialchars($t['tanggal']) ?></td>
                    <td>Rp <?= number_format($t['total'],0,',','.') ?></td>
                    <td><span class="badge bg-info text-dark"><?= htmlspecialchars($t['status']) ?></span></td>
                    <td>
                      <a class="btn btn-sm btn-outline-primary" href="detail.php?id=<?= $t['id_transaksi'] ?>">Detail</a>
                      <a class="btn btn-sm btn-outline-success" href="struk.php?id=<?= $t['id_transaksi'] ?>" target="_blank">Struk</a>
                    </td>
                  </tr>
                <?php endforeach; ?>
              </tbody>
            </table>
          <?php endif; ?>
        </div>
      <?php endif; ?>

    </div>
  </div>
</div>
</body>
</html>