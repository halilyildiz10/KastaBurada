// Kodların çalışması için tüm sayfanın yüklenmesini bekle
document.addEventListener("DOMContentLoaded", function() {

    // ============ ÜST RESİM UYGULAMASI (Galeri) ============
    
    // Gerekli HTML elemanlarını seç
    const buyukResim = document.getElementById("buyukGaleriResmi");
    const kucukResimler = document.querySelectorAll(".kucuk-resimler img");

    // Her bir küçük resme "mouseover" (mouse ile üzerine gelme) olayı ekle
    kucukResimler.forEach(function(kucukResim) {
        kucukResim.addEventListener("mouseover", function() {
            // Mouse ile üzerine gelinen küçük resmin 'data-buyuk-resim' özelliğindeki
            // resim yolunu al ve büyük resmin 'src' özelliğine ata.
            const yeniBuyukResimYolu = kucukResim.getAttribute("data-buyuk-resim");
            buyukResim.src = yeniBuyukResimYolu;
        });
    });


    // ============ YAPRAK UYGULAMASI (Sekmeler) ============

    // Gerekli HTML elemanlarını seç
    const sekmeBasliklari = document.querySelectorAll(".sekme-basliklari li");
    const sekmeIcerikleri = document.querySelectorAll(".tab-icerik");

    // Her bir sekme başlığına "click" (tıklama) olayı ekle
    sekmeBasliklari.forEach(function(baslik) {
        baslik.addEventListener("click", function() {
            
            // Tıklanan sekmenin 'data-tab' özelliğini al (örn: "tab1")
            const hedefTab = baslik.getAttribute("data-tab"); // veya this.dataset.tab

            // 1. Tüm sekme başlıklarından "aktif" sınıfını kaldır
            sekmeBasliklari.forEach(function(item) {
                item.classList.remove("aktif");
            });

            // 2. Tüm içerik panellerinden "aktif" sınıfını kaldır
            sekmeIcerikleri.forEach(function(icerik) {
                icerik.classList.remove("aktif");
            });

            // 3. Sadece tıklanan sekme başlığına "aktif" sınıfını ekle
            baslik.classList.add("aktif");

            // 4. Sadece hedef içerik paneline "aktif" sınıfını ekle
            document.getElementById(hedefTab).classList.add("aktif");
        });
    });

});