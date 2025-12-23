// Sayfa yüklendiğinde çalışacak kodlar
document.addEventListener('DOMContentLoaded', () => {
    
    // HTML elemanlarını seçiyoruz
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Hamburger butonuna tıklanma olayı
    hamburger.addEventListener('click', () => {
        // 'active' sınıfını ekle/çıkar (toggle)
        navLinks.classList.toggle('active');
        
        // Animasyonlu ikon değişimi (İsteğe bağlı)
        hamburger.classList.toggle('toggle');
    });

});