<?php
include '../config/koneksi.php';
$labels = [];
$data = [];
for($i=6;$i>=0;$i--){
    $d = date('Y-m-d', strtotime("-$i days"));
    $labels[] = $d;
    $r = mysqli_fetch_assoc(mysqli_query($koneksi, "SELECT COALESCE(SUM(total),0) as s FROM transaksi WHERE tanggal='$d'"));
    $data[] = (int)$r['s'];
}
header('Content-Type: application/json');
echo json_encode(['labels'=>$labels,'data'=>$data]);