// Ambil elemen
const btnPlay = document.querySelector('#button .mulai');
const message1 = document.querySelector('.message-box1');
const message2 = document.querySelector('.message-box2');
const message2P = document.querySelector('.message-box2 .pesan p');
const hilang1 = document.querySelector('.hilang1');
const hilang2 = document.querySelector('.hilang2');
const nama1 = document.querySelectorAll('.nama h2')[0];
const nama2 = document.querySelectorAll('.nama h2')[1];
const waktu = document.getElementById('waktu');
const jam = waktu.querySelector('h1');
const hari = waktu.querySelector('p');
const body = document.querySelector('.body');
const audio = document.querySelector('.audio');

// Background awal
body.classList.add('background1');

// Waktu & tanggal
const date = new Date();
const hour = String(date.getHours()).padStart(2, '0');
const minutes = String(date.getMinutes()).padStart(2, '0');
const tgl = date.getDate();
const year = date.getFullYear();

function dayID() {
  const hariArr = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  return hariArr[date.getDay()];
}

function monthID() {
  const bulanArr = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  return bulanArr[date.getMonth()];
}

hari.textContent = `${dayID()}, ${tgl} ${monthID()} ${year}`;
jam.textContent = `${hour}:${minutes}`;

// Data pesan
const pengirim = "warung seblak";
const nomorWa = "6282255723257"; // tanpa 0 di awal
const textWa = "Ah bisa aja kamu";
const pesan = `Pada akhirnya, kita jadi pasangan kriminal rasa tropis: kamu maling mangga dengan pesona, aku nyolong nanas demi cinta. Cinta kita ilegal, tapi manisnya kayak smoothie campur dosa.`;

// Isi nama pengirim
nama1.textContent = pengirim || "Nama Kamu";
nama2.textContent = pengirim || "Nama Kamu";

// Event tombol Mulai
btnPlay.addEventListener('click', () => {
  // Play audio, beberapa browser hanya izinkan audio play saat user interaction
  if (audio.paused) audio.play();

  message1.style.display = "block";
  message1.style.transform = "translateX(0)";
  btnPlay.style.display = "none";
  hilang1.style.display = "block";
});

// Event tombol Buka Pesannya
hilang1.addEventListener('click', () => {
  message1.style.display = "none";
  message2.style.display = "block";
  message2.style.transform = "translateX(0)";
  hilang1.style.display = "none";
  hilang2.style.display = "block";

  Swal.fire({
    imageUrl: "img/stiker_mylove.gif",
    imageHeight: 120,
    title: 'Halo Kenalan Dong, Nama Kamu Siapa?',
    html: `<input type="text" id="login" class="swal2-input" placeholder="Nama Kamu">`,
    confirmButtonText: 'Kirim',
    focusConfirm: false,
    preConfirm: () => {
      const login = Swal.getPopup().querySelector('#login').value;
      if (!login) {
        Swal.showValidationMessage('Masukin Nama Kamu Dong, Aku Mau Kenalan :(');
      }
      return login;
    }
  }).then((result) => {
    if (!result.isConfirmed) return;

    const namaUser = result.value;
    const namaAwal = namaUser.charAt(0).toUpperCase();
    const txt = `Halo, Nama kamu ${namaUser}, Nama kamu berawal dari huruf ${namaAwal}, ${pesan}`;

    let i = 0;
    const speed = 50;
    message2P.innerHTML = "";
    message2.classList.remove('kelip');
    hilang2.style.display = "none";

    const typeWriter = () => {
      if (i < txt.length) {
        message2P.innerHTML += txt.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
      } else {
        message2.classList.add('kelip');
        body.classList.replace('background1', 'background2');
        body.classList.add('muncul');
        hilang2.style.display = "block";
      }
    };

    typeWriter();
  });
});

// Event tombol Balas Pesan
hilang2.addEventListener('click', () => {
  const encodedText = encodeURIComponent(textWa);
  window.open(`https://wa.me/${nomorWa}/?text=${encodedText}`, '_blank');
});
