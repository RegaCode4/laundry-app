<?php
include '../layout/header.php';
include '../config/koneksi.php';
?>
<h3>Chart Omzet Harian (7 hari terakhir)</h3>
<canvas id="chartOmzet" width="400" height="150"></canvas>

<script>
fetch('chart_data.php')
.then(res => res.json())
.then(data => {
  const ctx = document.getElementById('chartOmzet').getContext('2d');
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.labels,
      datasets: [{
        label: 'Omzet',
        data: data.data,
        fill: true,
        tension: 0.3,
      }]
    },
    options: {responsive:true}
  });
});
</script>
<?php include '../layout/footer.php'; ?>