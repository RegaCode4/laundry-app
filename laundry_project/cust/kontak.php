<?php include 'partials/header.php'; ?>

<h3 class="fw-bold mb-3">Kontak Kami</h3>

<form class="row g-3 needs-validation" novalidate>
  <div class="col-md-6">
    <input type="text" class="form-control" placeholder="Nama" required>
    <div class="invalid-feedback">Nama wajib diisi</div>
  </div>

  <div class="col-md-6">
    <input type="email" class="form-control" placeholder="Email" required>
    <div class="invalid-feedback">Email tidak valid</div>
  </div>

  <div class="col-12">
    <textarea class="form-control" placeholder="Pesan" rows="4" required></textarea>
    <div class="invalid-feedback">Pesan wajib diisi</div>
  </div>

  <div class="col-12">
    <button class="btn btn-primary rounded-pill">Kirim Pesan</button>
  </div>
</form>

<script>
(() => {
  'use strict'
  const forms = document.querySelectorAll('.needs-validation')
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }
      form.classList.add('was-validated')
    }, false)
  })
})()
</script>

<?php include 'partials/footer.php'; ?>
