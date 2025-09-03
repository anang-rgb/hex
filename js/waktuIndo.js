(() => {
  // Ambil tanggal sekarang
  const now = new Date();
  const day = now.getDay();     // 0-6, Minggu = 0
  const month = now.getMonth(); // 0-11
  const date = now.getDate();
  const year = now.getFullYear();

  // Fungsi nama hari dalam Bahasa Indonesia
  const getDayID = () => {
    const hari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return hari[day];
  };

  // Fungsi nama bulan dalam Bahasa Indonesia
  const getMonthID = () => {
    const bulan = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return bulan[month];
  };

  // Update elemen waktu jika ada
  const waktuEl = document.getElementById('waktu');
  if (waktuEl) {
    const jamEl = waktuEl.querySelector('h1');
    const hariEl = waktuEl.querySelector('p');

    const hour = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    if (jamEl) jamEl.textContent = `${hour}:${minutes}`;
    if (hariEl) hariEl.textContent = `${getDayID()}, ${date} ${getMonthID()} ${year}`;
  }
})();
