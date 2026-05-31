<?php include 'partials/header.php'; ?>

<style>
  #heroCarousel { position: relative; }
  .carousel-control-prev, .carousel-control-next {
    width: 50px; height: 50px; top: 50%; transform: translateY(-50%); 
    background: rgba(0, 0, 0, 0.4); border-radius: 50%; border: none;
    display: flex; align-items: center; justify-content: center; z-index: 10;
  }
  .carousel-control-prev { left: 15px; }
  .carousel-control-next { right: 15px; }
  .carousel-control-prev-icon, .carousel-control-next-icon { 
    filter: brightness(0) invert(1); width: 20px; height: 20px;
  }
  .carousel-control-prev:hover, .carousel-control-next:hover {
    background: rgba(0, 0, 0, 0.7);
  }
  
  .banner-slide {
    background: linear-gradient(135deg, #ff9500 0%, #ff7a00 50%, #2196F3 50%, #64B5F6 100%);
    min-height: 300px;
    display: flex;
    align-items: center;
    color: white;
    padding: 40px;
    border-radius: 12px;
    position: relative;
    overflow: hidden;
  }
  
  .banner-content {
    flex: 1; z-index: 5;
  }
  
  .banner-heading {
    font-size: 48px; font-weight: bold; line-height: 1.2; margin-bottom: 15px;
  }
  
  .banner-promo {
    background: rgba(255, 255, 255, 0.2);
    display: inline-block;
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 14px;
    margin: 10px 0;
  }
  
  .banner-discount {
    font-size: 24px; font-weight: bold; margin-top: 10px;
  }
  
  .banner-image {
    flex: 1; text-align: center;
  }
  
  .banner-image img {
    max-height: 280px; object-fit: contain;
  }
</style>

<div id="heroCarousel" class="carousel slide mb-5" data-bs-ride="carousel" data-bs-interval="2000">
  <div class="carousel-inner rounded-3 shadow">
    <div class="carousel-item active">
      <div class="banner-slide">
        <div class="banner-content">
          <div class="banner-heading">FRESH LOOK<br>FRESH DEAL</div>
          <div class="banner-promo">DISKON HINGGA</div>
          <div class="banner-discount">UP TO 12%</div>
        </div>
        <div class="banner-image">
          <img src="assets/img/banner1.jpg" alt="Promo">
        </div>
      </div>
    </div>
    <div class="carousel-item">
      <div class="banner-slide" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #ff9500 50%, #ffb74d 100%);">
        <div class="banner-content">
          <div class="banner-heading">BERSIH<br>MAKSIMAL</div>
          <div class="banner-promo">PROMO PILLOW CARE</div>
          <div class="banner-discount">UP TO 15%</div>
        </div>
        <div class="banner-image">
          <img src="assets/img/banner2.jpg" alt="Pillow Care">
        </div>
      </div>
    </div>
    <div class="carousel-item">
      <div class="banner-slide" style="background: linear-gradient(135deg, #2196F3 0%, #64B5F6 50%, #4CAF50 50%, #8BC34A 100%);">
        <div class="banner-content">
          <div class="banner-heading">BEDCOVER<br>CLEANING</div>
          <div class="banner-promo">PERAWATAN LENGKAP</div>
          <div class="banner-discount">UP TO 10%</div>
        </div>
        <div class="banner-image">
          <img src="assets/img/fotbar.jpg" alt="Bedcover">
        </div>
      </div>
    </div>
  </div>
  
  <button class="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>

<h2 class="fw-bold mb-3">Laundry Terdekat & Terlengkap</h2>
<p class="text-muted mb-4">
  Layanan laundry profesional dengan standar kebersihan tinggi.
</p>

<div class="d-flex gap-2">
  <a href="layanan.php" class="btn btn-primary rounded-pill">
    Lihat Layanan
  </a>
  <a href="kontak.php" class="btn btn-success rounded-pill">
    Hubungi Kami
  </a>
</div>

<?php include 'partials/footer.php'; ?>
