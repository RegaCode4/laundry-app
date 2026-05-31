<?php
include '../layout/header.php';
include '../config/koneksi.php';
include '../config/validasi.php';

$id = (int)$_GET['id'];

/* data pelanggan */
$data = mysqli_fetch_assoc(
    mysqli_query($koneksi, "SELECT * FROM pelanggan WHERE id_pelanggan=$id")
);
if(!$data){
    echo "Data tidak ditemukan";
    exit;
}

/* data layanan */
$layanan = mysqli_query($koneksi, "SELECT * FROM layanan");

if(isset($_POST['update'])){
    $nama       = bersih($_POST['nama']);
    $hp         = bersih($_POST['hp']);
    $alamat     = bersih($_POST['alamat']);
    $id_layanan = (int)$_POST['id_layanan'];

    mysqli_query($koneksi, "
        UPDATE pelanggan SET
            nama='$nama',
            no_hp='$hp',
            alamat='$alamat',
            id_layanan='$id_layanan'
        WHERE id_pelanggan=$id
    ");

    header('Location: index.php');
    exit;
}
?>

<h3>Edit Pelanggan</h3>

<div class="card shadow-sm col-md-6">
  <div class="card-body">
    <form method="post">

      <div class="mb-3">
        <label class="form-label">Nama Pelanggan</label>
        <input class="form-control" name="nama"
               value="<?= htmlspecialchars($data['nama']) ?>" required>
      </div>

      <div class="mb-3">
        <label class="form-label">No HP</label>
        <input class="form-control" name="hp"
               value="<?= htmlspecialchars($data['no_hp']) ?>" required>
      </div>

      <div class="mb-3">
        <label class="form-label">Alamat</label>
        <textarea class="form-control" name="alamat" rows="3" required><?= 
            htmlspecialchars($data['alamat']) ?></textarea>
      </div>

      <!-- EDIT LAYANAN -->
      <div class="mb-3">
        <label class="form-label">Layanan Laundry</label>
        <select name="id_layanan" class="form-select" required>
          <option value="">-- Pilih Layanan --</option>
          <?php while($l = mysqli_fetch_assoc($layanan)): ?>
            <option value="<?= $l['id_layanan'] ?>"
              <?= ($l['id_layanan'] == $data['id_layanan']) ? 'selected' : '' ?>>
              <?= htmlspecialchars($l['nama_layanan']) ?> 
              (Rp <?= number_format($l['harga']) ?>)
            </option>
          <?php endwhile; ?>
        </select>
      </div>

      <button class="btn btn-primary" name="update">
        <i class="bi bi-save"></i> Update
      </button>

      <a href="index.php" class="btn btn-secondary ms-2">
        <i class="bi bi-arrow-left"></i> Kembali
      </a>

    </form>
  </div>
</div>

<?php include '../layout/footer.php'; ?>
