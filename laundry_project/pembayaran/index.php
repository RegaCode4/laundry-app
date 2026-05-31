<?php
include '../layout/header.php';
include '../config/koneksi.php';

$q = mysqli_query($koneksi, "
    SELECT p.*, t.tanggal, t.total
    FROM pembayaran p
    LEFT JOIN transaksi t ON p.id_transaksi = t.id_transaksi
    ORDER BY p.id_pembayaran DESC
");
?>

<h3>
    Riwayat Pembayaran
    <a class="btn btn-sm btn-primary" href="tambah.php">Upload Bukti</a>
</h3>

<table class="table table-striped">
<thead>
<tr>
    <th>No</th>
    <th>ID Transaksi</th>
    <th>Tanggal Bayar</th>
    <th>Metode</th>
    <th>Bukti</th>
</tr>
</thead>
<tbody>
<?php while($r = mysqli_fetch_assoc($q)): ?>
<tr>
    <td><?= $r['id_pembayaran'] ?></td>
    <td><?= $r['id_transaksi'] ?></td>
    <td><?= $r['tanggal_bayar'] ?></td>
    <td><?= htmlspecialchars($r['metode']) ?></td>
    <td>
        <?php if(!empty($r['bukti']) && file_exists('../uploads/'.$r['bukti'])): ?>
            <a href="../uploads/<?= urlencode($r['bukti']) ?>" target="_blank">
                Lihat
            </a>
            <a href="../uploads/<?= urlencode($r['bukti']) ?>" 
               download class="ms-2">
                Download
            </a>
        <?php else: ?>
            -
        <?php endif; ?>
    </td>
</tr>
<?php endwhile; ?>
</tbody>
</table>

<?php include '../layout/footer.php'; ?>
