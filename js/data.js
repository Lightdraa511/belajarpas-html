// Data 8 pertanyaan kuis gaya belajar (Visual, Auditori, Kinestetik)
const QUESTIONS = [
  {
    text: 'Saat mempelajari materi baru yang cukup rumit, cara apa yang paling membantumu cepat paham?',
    options: [
      {
        text: 'Melihat diagram, peta konsep, atau catatan yang ditata dengan penanda warna.',
        style: 'visual',
      },
      {
        text: 'Mendengarkan penjelasan guru atau berdiskusi langsung dengan teman.',
        style: 'auditori',
      },
      {
        text: 'Langsung mencoba latihan soal atau mempraktikkan contohnya sendiri.',
        style: 'kinestetik',
      },
    ],
  },
  {
    text: 'Kamu baru saja menonton video pembelajaran. Apa yang paling sering kamu lakukan setelahnya?',
    options: [
      {
        text: 'Menyalin ulang poin penting ke dalam bentuk bagan atau tabel ringkas.',
        style: 'visual',
      },
      {
        text: 'Menceritakan kembali isi videonya kepada teman atau keluarga.',
        style: 'auditori',
      },
      {
        text: 'Mencoba langkah-langkah di dalam videonya secara langsung.',
        style: 'kinestetik',
      },
    ],
  },
  {
    text: 'Ketika menghafal rumus atau materi, cara mana yang paling berhasil untukmu?',
    options: [
      {
        text: 'Menuliskannya besar-besar dengan warna berbeda di kertas atau sticky notes.',
        style: 'visual',
      },
      {
        text: 'Membaca nyaring atau merekam suaramu lalu memutarnya berulang kali.',
        style: 'auditori',
      },
      {
        text: 'Menulis ulang sambil berjalan-jalan kecil saat mengulang hafalan.',
        style: 'kinestetik',
      },
    ],
  },
  {
    text: 'Saat mengerjakan tugas kelompok, peran yang paling nyaman bagimu adalah…',
    options: [
      {
        text: 'Menyusun materi presentasi, diagram, atau desain slide.',
        style: 'visual',
      },
      {
        text: 'Menjadi pembicara atau moderator saat diskusi berlangsung.',
        style: 'auditori',
      },
      {
        text: 'Mengatur percobaan, demo, atau aktivitas yang melibatkan gerakan.',
        style: 'kinestetik',
      },
    ],
  },
  {
    text: 'Kalau kamu harus belajar untuk ujian besok, tempat dan cara belajarmu biasanya…',
    options: [
      {
        text: 'Meja rapi dengan catatan berwarna dan sorotan yang mudah dipindai mata.',
        style: 'visual',
      },
      {
        text: 'Berbicara dengan kelompok belajar atau meminta orang lain menguji lewat tanya-jawab.',
        style: 'auditori',
      },
      {
        text: 'Bergerak sambil mengulang materi, misalnya berjalan atau menulis di papan.',
        style: 'kinestetik',
      },
    ],
  },
  {
    text: 'Ketika teman menjelaskan ulang materi yang tadi kamu tidak paham, kamu lebih suka ia…',
    options: [
      {
        text: 'Menggambar sketsa atau diagram sambil menjelaskan.',
        style: 'visual',
      },
      {
        text: 'Menjelaskan dengan suaranya saja, pelan dan jelas, tanpa tulisan.',
        style: 'auditori',
      },
      {
        text: 'Memberi contoh benda nyata atau memintamu mencobanya langsung.',
        style: 'kinestetik',
      },
    ],
  },
  {
    text: 'Setelah mengikuti kelas atau pelatihan, apa yang paling lama kamu ingat?',
    options: [
      {
        text: 'Tulisan papan, slide, atau gambar yang dipakai narasumber.',
        style: 'visual',
      },
      {
        text: 'Suara narasumber, cerita yang ia sampaikan, atau diskusi yang terjadi.',
        style: 'auditori',
      },
      {
        text: 'Aktivitas praktik atau latihan yang kamu kerjakan sendiri.',
        style: 'kinestetik',
      },
    ],
  },
  {
    text: 'Saat menghadapi kesulitan memahami pelajaran, langkah pertamamu biasanya…',
    options: [
      {
        text: 'Mencari video atau infografis yang memvisualisasikan materinya.',
        style: 'visual',
      },
      {
        text: 'Meminta bantuan seseorang untuk menjelaskan secara lisan.',
        style: 'auditori',
      },
      {
        text: 'Mengerjakan contoh soal serupa sampai kamu menemukan polanya sendiri.',
        style: 'kinestetik',
      },
    ],
  },
];

const STYLE_CONTENT = {
  visual: {
    name: 'Visual',
    description:
      'Kamu paling mudah menyerap informasi saat melihat hubungan antaride dalam bentuk bagan, diagram, atau catatan yang tersusun rapi. Tata letak halaman yang bersih dan penanda warna secukupnya membantu ingatanmu bertahan lebih lama.',
    tips: [
      'Buat peta konsep singkat setiap selesai membaca satu bab untuk melihat alur besar materinya.',
      'Gunakan satu warna pena tambahan saja untuk menandai definisi atau rumus inti di catatan.',
      'Ubah daftar materi hafalan menjadi tabel perbandingan atau diagram alur dua kolom.',
    ],
  },
  auditori: {
    name: 'Auditori',
    description:
      'Kamu paling mudah memahami dan mengingat materi lewat suara: mendengarkan penjelasan, berdiskusi, atau mengucapkan kembali materi dengan kata-katamu sendiri. Menceritakan ulang apa yang kamu pelajari membuatnya melekat lebih lama.',
    tips: [
      'Bacakan materi penting dengan suara nyaring, atau merekamnya lalu mendengarkan ulang di waktu senggang.',
      'Jelaskan materi kepada teman atau keluarga dengan kata-katamu sendiri tanpa melihat catatan.',
      'Ikut kelompok belajar berbasis diskusi dan tanya-jawab, bukan sekadar membaca bersama.',
    ],
  },
  kinestetik: {
    name: 'Kinestetik',
    description:
      'Kamu paling mudah belajar dengan melakukan: mencoba langsung, mengerjakan latihan, atau melibatkan gerakan saat menyerap materi. Pengalaman nyata membuat konsep abstrak terasa lebih konkret bagimu.',
    tips: [
      'Selesaikan latihan soal atau studi kasus segera setelah membaca teori, jangan menumpuknya di akhir.',
      'Belajar sambil bergerak ringan, misalnya berjalan pelan saat mengulang hafalan.',
      'Gunakan kartu catatan yang bisa kamu susun, pilah, dan urutkan ulang dengan tangan.',
    ],
  },
};

const MIXED_INTRO =
  'Skor gaya belajarmu berimbang tinggi di lebih dari satu gaya. Artinya, kamu fleksibel dan bisa mengambil yang terbaik dari tiap gaya sesuai jenis materinya.';

const ORDERED_STYLES = ['visual', 'auditori', 'kinestetik'];
