/* MindCare - data konten bersama: Edukasi, Kegiatan, Rujukan Profesional, dan Aturan Komunitas.
   Halaman anggota membaca versi publik lewat MCKonten.publik(jenis).
   Panel staf (Kelola Konten, UC-19) menambah, mengubah, menyimpan draf, dan menghapus konten lewat MCKonten.simpan/hapus.
   Perubahan staf disimpan di localStorage 'mindcare_admin_konten'. Semua nama dan kontak adalah data contoh. */
const MCKonten=(()=>{
const KEY='mindcare_admin_konten';
const muat=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const simpanLS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const hari=n=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+n);return iso(d)};
const sabtu=(()=>{const n=(6-new Date().getDay()+7)%7;return n<2?n+7:n})();
const MEET='Google Meet (tautan dikirim ke pendaftar)';
const DARING='Seluruh Indonesia (daring)';
const DASAR={
edukasi:[
{id:'lelah-burnout',jenis:'Artikel',topik:'Burnout',waktu:'4 mnt baca',ico:'batt',judul:'Mengenal Perbedaan Lelah Biasa dan Burnout',
 ringkas:'Lelah biasa membaik setelah istirahat, sedangkan burnout bertahan lebih lama dan terkait stres yang menumpuk. Kenali bedanya agar kamu tahu langkah berikutnya.',
 isi:['Hampir semua orang pernah merasa lelah setelah minggu yang padat. Rasa lelah seperti ini biasanya membaik setelah tidur cukup, akhir pekan yang tenang, atau libur singkat.',
 'Burnout berbeda. Organisasi Kesehatan Dunia (WHO) memasukkan burnout ke dalam ICD-11 sebagai fenomena yang berkaitan dengan pekerjaan, bukan sebagai kondisi medis. Burnout muncul dari stres kerja yang menumpuk dan tidak berhasil dikelola.',
 {h:'Tiga ciri burnout menurut WHO'},{ol:['Perasaan kehabisan energi atau kelelahan yang mendalam.','Jarak mental dari pekerjaan, atau perasaan negatif dan sinis terhadapnya.','Menurunnya efektivitas dalam bekerja.']},
 'Istilah ini secara resmi mengacu pada konteks pekerjaan. Banyak mahasiswa juga menggambarkan pola serupa saat beban akademik menumpuk, sehingga langkah-langkah di bawah tetap relevan.',
 {h:'Langkah kecil yang bisa dicoba'},{ul:['Ambil jeda singkat di sela pekerjaan, bukan hanya di akhir hari.','Tetapkan jam selesai bekerja atau belajar, lalu patuhi semampunya.','Bicarakan beban yang terlalu berat dengan atasan, dosen, atau teman yang kamu percaya.','Perhatikan tidur, makan, dan gerak tubuh sebagai dasar energimu.']},
 'Jika kelelahan menetap berminggu-minggu, mengganggu aktivitas sehari-hari, atau disertai perasaan putus asa, pertimbangkan untuk berbicara dengan tenaga profesional.'],
 sumber:['World Health Organization. (2019). Burn-out an “occupational phenomenon”: International Classification of Diseases.']},
{id:'kalimat-lembut',jenis:'Tips Praktis',topik:'Stres',waktu:'3 mnt baca',ico:'heart',judul:'5 Kalimat Lembut untuk Diri Sendiri Saat Merasa Gagal',
 ringkas:'Cara kita berbicara pada diri sendiri memengaruhi cara kita bangkit. Coba lima kalimat ini saat hari tidak berjalan sesuai rencana.',
 isi:['Saat gagal atau tertinggal, banyak orang langsung mengkritik dirinya dengan keras. Peneliti Kristin Neff menyebut alternatifnya sebagai self-compassion, yaitu bersikap baik pada diri sendiri, menyadari bahwa kesulitan juga dialami banyak orang, dan mengamati perasaan tanpa tenggelam di dalamnya.',
 {h:'Lima kalimat yang bisa kamu ucapkan'},{ol:['“Ini memang berat, dan wajar kalau aku merasa kecewa.”','“Banyak orang juga pernah ada di titik ini. Aku tidak sendirian.”','“Satu hasil tidak menentukan seluruh diriku.”','“Apa satu langkah kecil yang bisa kulakukan hari ini?”','“Aku boleh beristirahat dulu sebelum mencoba lagi.”']},
 'Kalimat-kalimat ini tidak menghapus masalah, tetapi memberi ruang untuk berpikir lebih jernih. Pilih satu yang paling terasa cocok, lalu tulis di catatan Mood Tracker-mu.'],
 sumber:['Neff, K. D. (2003). Self-compassion: An alternative conceptualization of a healthy attitude toward oneself. Self and Identity, 2(2), 85–101.']},
{id:'menemani-teman',jenis:'Artikel',topik:'Kecemasan',waktu:'5 mnt baca',ico:'users',judul:'Cara Menemani Teman yang Sedang Cemas',
 ringkas:'Kamu tidak perlu menjadi ahli untuk membantu. Hadir, mendengar, dan tidak menghakimi sering kali sudah sangat berarti.',
 isi:['Cemas adalah respons yang wajar terhadap situasi yang menekan. Namun, ketika kecemasan terasa berlebihan, berlangsung lama, dan mengganggu kegiatan sehari-hari, seseorang mungkin membutuhkan bantuan profesional.',
 {h:'Yang bisa kamu lakukan'},{ul:['Dengarkan tanpa buru-buru memberi solusi. Kalimat seperti “Aku di sini, ceritakan saja” membantu temanmu merasa aman.','Tanyakan apa yang ia butuhkan saat itu, misalnya ditemani, dialihkan, atau dibiarkan tenang sejenak.','Hindari kalimat yang meremehkan seperti “Ah, itu cuma pikiranmu.”','Tawarkan bantuan praktis, misalnya menemaninya berjalan sebentar atau mengambilkan air minum.','Jika kecemasannya menetap, ajak ia menghubungi tenaga profesional dan tawarkan diri untuk menemani.']},
 {h:'Jaga dirimu juga'},'Menemani orang lain bisa melelahkan. Kamu boleh menetapkan batas dan meminta dukungan untuk dirimu sendiri.'],
 sumber:['World Health Organization. (2023). Anxiety disorders [Fact sheet].']},
{id:'napas-perlahan',jenis:'Video',topik:'Kecemasan',waktu:'2 mnt tonton',ico:'wind',judul:'Latihan Napas Perlahan Dua Menit',
 ringkas:'Panduan singkat bernapas perlahan dengan hembusan yang lebih panjang. Cocok sebelum presentasi, ujian, atau saat pikiran terasa penuh.',
 isi:['Video ini memandu latihan napas sederhana yang bisa dilakukan di mana saja. Berikut langkah-langkahnya jika kamu ingin mencoba tanpa video.',
 {ol:['Duduk dengan nyaman dan letakkan kedua kaki di lantai.','Tarik napas perlahan lewat hidung sambil menghitung sampai empat.','Hembuskan perlahan lewat mulut sambil menghitung sampai enam.','Ulangi selama sekitar dua menit, lalu perhatikan perubahan di tubuhmu.']},
 'Penelitian menunjukkan bahwa bernapas perlahan berkaitan dengan rasa lebih tenang dan rileks. Hentikan latihan jika kamu merasa pusing, lalu bernapaslah seperti biasa.'],
 sumber:['Zaccaro, A., Piarulli, A., Laurino, M., Garbella, E., Menicucci, D., Neri, B., & Gemignani, A. (2018). How breath-control can change your life: A systematic review on psycho-physiological correlates of slow breathing. Frontiers in Human Neuroscience, 12, 353.']},
{id:'ritme-skripsi',jenis:'Tips Praktis',topik:'Stres',waktu:'4 mnt baca',ico:'cap',judul:'Mengatur Ritme Belajar Saat Mengerjakan Skripsi',
 ringkas:'Skripsi terasa lebih ringan saat dipecah menjadi langkah kecil. Coba ritme kerja yang realistis dan beri ruang untuk istirahat.',
 isi:['Tugas besar yang tidak jelas ujungnya mudah membuat kita menunda. Kuncinya adalah membuat tugas itu terasa bisa dimulai hari ini.',
 {ol:['Pecah pekerjaan menjadi langkah kecil, misalnya “menulis tiga paragraf latar belakang”, bukan “mengerjakan bab 1”.','Kerjakan dalam blok fokus sekitar 25–50 menit, lalu ambil jeda singkat.','Tetapkan target harian yang realistis dan catat kemajuan sekecil apa pun.','Sampaikan kendala ke dosen pembimbing lebih awal, sebelum menumpuk.','Jaga rutinitas dasar seperti tidur, makan, dan bergerak, karena energi pikiran bergantung padanya.']},
 'Jika stres terasa terus meningkat dan sulit dikendalikan, berbagi di komunitas Academic Stress Support atau berbicara dengan konselor kampus bisa membantu.'],
 sumber:['World Health Organization. (2023). Stress [Questions and answers].']},
{id:'tidur-mood',jenis:'Artikel',topik:'Gaya Hidup Sehat',waktu:'4 mnt baca',ico:'moon',judul:'Tidur Cukup dan Suasana Hati',
 ringkas:'Kurang tidur membuat emosi lebih mudah naik turun. Kenali kebutuhan tidurmu dan kebiasaan kecil yang membantu tidur lebih nyenyak.',
 isi:['Setelah tidur yang buruk, banyak orang merasa lebih mudah tersinggung, sulit berkonsentrasi, dan cepat lelah. Tidur yang cukup membantu tubuh dan pikiran memulihkan diri.',
 'American Academy of Sleep Medicine dan Sleep Research Society menyarankan orang dewasa tidur 7 jam atau lebih setiap malam secara teratur.',
 {h:'Kebiasaan yang membantu'},{ul:['Tidur dan bangun pada jam yang kurang lebih sama setiap hari, termasuk akhir pekan.','Kurangi penggunaan layar ponsel menjelang tidur.','Batasi kopi atau minuman berkafein pada sore dan malam hari.','Jika pikiran terasa penuh, tuliskan dulu di catatan sebelum berbaring.']},
 'Jika sulit tidur berlangsung lama dan mengganggu aktivitas, konsultasikan dengan tenaga kesehatan.'],
 sumber:['Watson, N. F., Badr, M. S., Belenky, G., et al. (2015). Recommended amount of sleep for a healthy adult: A joint consensus statement of the American Academy of Sleep Medicine and Sleep Research Society. Sleep, 38(6), 843–844.']},
{id:'batas-kerja',jenis:'Video',topik:'Burnout',waktu:'6 mnt tonton',ico:'brief',judul:'Menetapkan Batas Kerja yang Sehat',
 ringkas:'Video singkat tentang cara menjaga jam kerja, notifikasi, dan kapasitas diri agar energi tidak habis.',
 isi:['Pekerjaan yang terus terbawa ke luar jam kerja membuat tubuh sulit beristirahat. Video ini membahas cara sederhana menjaga batas tersebut.',
 {h:'Poin penting dalam video'},{ul:['Tentukan jam selesai bekerja dan beri tahu rekan atau kelompokmu.','Matikan notifikasi kerja atau tugas kelompok di luar jam yang disepakati.','Sampaikan kapasitasmu dengan jujur sebelum menerima tugas tambahan.','Jadwalkan waktu istirahat seperti kamu menjadwalkan rapat.']},
 'WHO menyebut beban kerja berlebih dan jam kerja yang panjang atau tidak fleksibel sebagai risiko bagi kesehatan mental di tempat kerja.'],
 sumber:['World Health Organization. (2024). Mental health at work [Fact sheet].']},
{id:'jalan-santai',jenis:'Tips Praktis',topik:'Gaya Hidup Sehat',waktu:'3 mnt baca',ico:'walk',judul:'Jalan Santai 10 Menit untuk Menjernihkan Pikiran',
 ringkas:'Gerak ringan bisa menjadi jeda yang menyegarkan. Mulai dari sepuluh menit, tanpa target berat.',
 isi:['Aktivitas fisik tidak harus berupa olahraga berat. Jalan santai di sekitar rumah atau kampus sudah termasuk gerak yang bermanfaat.',
 'WHO menyarankan orang dewasa melakukan aktivitas fisik intensitas sedang 150–300 menit per minggu. Aktivitas fisik juga dikaitkan dengan berkurangnya gejala depresi dan kecemasan.',
 {ol:['Pilih waktu yang mudah, misalnya setelah makan siang atau sore hari.','Mulai dari sepuluh menit dan tambah perlahan jika terasa nyaman.','Perhatikan sekitarmu, misalnya suara, warna, dan napasmu.','Ajak teman jika ingin sekalian mengobrol.']}],
 sumber:['World Health Organization. (2020). WHO guidelines on physical activity and sedentary behaviour.']},
{id:'tanda-stres',jenis:'Artikel',topik:'Stres',waktu:'5 mnt baca',ico:'bulb',judul:'Mengenali Tanda Stres Akademik Sejak Dini',
 ringkas:'Stres sering datang perlahan. Kenali tandanya pada tubuh, pikiran, dan kebiasaan agar kamu bisa mengambil jeda lebih awal.',
 isi:['Stres adalah respons alami saat kita menghadapi tuntutan atau tekanan. Sedikit stres bisa membantu kita fokus, tetapi stres yang terus menumpuk dapat memengaruhi kesehatan fisik dan mental.',
 {h:'Tanda yang sering muncul'},{ul:['Sulit tidur atau tidur tidak nyenyak.','Sulit berkonsentrasi dan mudah lupa.','Mudah tersinggung atau merasa cemas tanpa sebab yang jelas.','Menunda tugas lebih sering dari biasanya.','Menarik diri dari teman atau kegiatan yang biasanya disukai.']},
 'Mencatat mood setiap hari dapat membantumu melihat pola ini lebih cepat. Jika tanda-tanda tersebut menetap dan mengganggu, jangan ragu mencari bantuan.'],
 sumber:['World Health Organization. (2023). Stress [Questions and answers].']}],
kegiatan:()=>[
{id:'k1',jenis:'Sharing Session',judul:'Mindful Breathing Bersama',tgl:hari(1),mulai:'19:30',selesai:'20:30',format:'Daring',tempat:MEET,narasumber:'Fasilitator Sebaya MindCare',komunitas:'Anxiety Support Group',kuota:40,terisi:23,desk:'Sesi latihan napas dan berbagi cerita singkat untuk meredakan ketegangan setelah hari yang padat. Kamera boleh dimatikan.'},
{id:'k2',jenis:'Diskusi Kelompok',judul:'Mengurai Beban Overthinking Skripsi',tgl:hari(sabtu),mulai:'10:00',selesai:'11:30',format:'Daring',tempat:MEET,narasumber:'Siti Rahma, S.Psi.',komunitas:'Academic Stress Support',kuota:12,terisi:10,desk:'Lingkar diskusi kecil untuk mahasiswa tingkat akhir. Peserta berbagi cara menghadapi pikiran yang terus berputar soal skripsi, dipandu fasilitator.'},
{id:'k3',jenis:'Webinar',judul:'Mengenal Burnout pada Mahasiswa dan Pekerja Muda',tgl:hari(5),mulai:'19:00',selesai:'20:30',format:'Daring',tempat:'Zoom Webinar',narasumber:'Dr. Arina Savitri, M.Psi., Psikolog',komunitas:'Burnout Recovery',kuota:200,terisi:134,desk:'Webinar tentang ciri burnout, bedanya dengan lelah biasa, dan langkah awal pemulihan. Tersedia sesi tanya jawab anonim.'},
{id:'k4',jenis:'Workshop',judul:'Menulis Jurnal Refleksi untuk Pemula',tgl:hari(8),mulai:'15:30',selesai:'17:00',format:'Tatap muka',tempat:'Ruang Serbaguna Perpustakaan Kampus, Surabaya',narasumber:'Budi Santoso, M.Psi.',komunitas:'Healthy Lifestyle Community',kuota:30,terisi:30,desk:'Workshop praktik menulis jurnal sederhana untuk mengenali pola emosi. Alat tulis disediakan.'},
{id:'k5',jenis:'Diskusi Kelompok',judul:'Lingkar Dengar: Ekspektasi Keluarga dan Pilihan Karier',tgl:hari(12),mulai:'19:30',selesai:'21:00',format:'Daring',tempat:MEET,narasumber:'Fara Pratama (Peer Mentor)',komunitas:'First Jobber & Quarter Life Journey',kuota:10,terisi:4,desk:'Ruang berbagi tentang tekanan ekspektasi keluarga dalam memilih karier. Maksimal 10 peserta agar semua mendapat giliran bicara.'},
{id:'k6',jenis:'Webinar',judul:'Tidur Cukup, Pikiran Lebih Jernih',tgl:hari(15),mulai:'16:00',selesai:'17:00',format:'Daring',tempat:'Zoom Webinar',narasumber:'dr. Nadia Kusuma',komunitas:'Healthy Lifestyle Community',kuota:150,terisi:61,desk:'Membahas hubungan tidur dan suasana hati, serta kebiasaan kecil untuk tidur lebih teratur.'},
{id:'k7',jenis:'Sharing Session',judul:'Cerita Pejuang Skripsi: Bertahan di Bab 4',tgl:hari(-4),mulai:'19:00',selesai:'20:30',format:'Daring',tempat:MEET,narasumber:'Fasilitator Sebaya MindCare',komunitas:'Academic Stress Support',kuota:50,terisi:38,desk:'Sesi berbagi pengalaman menghadapi revisi dan menjaga semangat di tahap akhir skripsi.'}],
rujukan:[
{id:'r1',nama:'Klinik Psikologi Nirwana Jiwa',tipe:'Klinik psikologi',jenis:'Psikolog',kota:'Surabaya',format:['Tatap muka','Daring'],keahlian:['Kecemasan','Stres akademik','Regulasi emosi'],jam:'Senin–Sabtu, 09.00–18.00',ket:'Melayani mahasiswa dan umum. Tersedia sesi daring melalui panggilan video.',telp:'(031) 000-1201',wa:'0812-0000-1201',email:'halo@nirwanajiwa.example',alamat:'Jl. Contoh Raya No. 12, Surabaya'},
{id:'r2',nama:'Dr. Arina Savitri, M.Psi., Psikolog',tipe:'Psikolog klinis',jenis:'Psikolog',kota:'Malang',format:['Tatap muka','Daring'],keahlian:['Manajemen stres','Burnout kerja','Kecemasan'],jam:'Selasa, Kamis, Sabtu, 13.00–20.00',ket:'Praktik mandiri. Disarankan menghubungi lebih dulu untuk menanyakan jadwal.',telp:'(0341) 000-2202',wa:'0812-0000-2202',email:'praktik.arina@mail.example',alamat:'Jl. Teladan No. 8, Malang'},
{id:'r3',nama:'Pusat Konseling Sahabat Kampus',tipe:'Layanan konseling kampus',jenis:'Konseling kampus',kota:'Surabaya',format:['Tatap muka'],keahlian:['Stres tugas akhir','Adaptasi perkuliahan','Konseling sebaya'],jam:'Senin–Jumat, 08.00–16.00',ket:'Khusus mahasiswa aktif. Layanan tanpa biaya dengan menunjukkan kartu mahasiswa.',telp:'(031) 000-3303',wa:'0812-0000-3303',email:'konseling@kampus.example',alamat:'Gedung Layanan Mahasiswa Lt. 2, Surabaya'},
{id:'r4',nama:'Biro Konseling Harmoni Jiwa Nusantara',tipe:'Biro konseling',jenis:'Konselor',kota:'Sidoarjo',format:['Tatap muka','Daring'],keahlian:['Kecemasan sosial','Relasi keluarga','Konseling kelompok'],jam:'Setiap hari, 09.00–21.00',ket:'Menyediakan konseling individu dan kelompok kecil.',telp:'(031) 000-4404',wa:'0812-0000-4404',email:'info@harmonijiwa.example',alamat:'Jl. Pahlawan No. 21, Sidoarjo'},
{id:'r5',nama:'dr. Bagas Pranata, Sp.KJ',tipe:'Dokter spesialis kedokteran jiwa',jenis:'Psikiater',kota:'Surabaya',format:['Tatap muka'],keahlian:['Gangguan kecemasan','Gangguan tidur','Depresi'],jam:'Senin dan Rabu, 16.00–20.00',ket:'Praktik di RS Sehat Sentosa. Janji temu dibuat melalui pendaftaran rumah sakit.',telp:'(031) 000-5505',wa:'-',email:'poli.jiwa@rssehat.example',alamat:'RS Sehat Sentosa, Jl. Kesehatan No. 5, Surabaya'},
{id:'r6',nama:'Teman Bicara',tipe:'Layanan konseling daring',jenis:'Konselor',kota:DARING,format:['Daring'],keahlian:['Stres','Burnout','Kesepian'],jam:'Setiap hari, 08.00–22.00',ket:'Dapat diakses dari mana saja melalui panggilan video atau chat.',telp:'-',wa:'0812-0000-6606',email:'halo@temanbicara.example',alamat:''},
{id:'r7',nama:'Ruang Tenang Psychology Center',tipe:'Klinik psikologi',jenis:'Psikolog',kota:'Jakarta',format:['Tatap muka','Daring'],keahlian:['Kecemasan','Burnout','Konseling pasangan'],jam:'Senin–Sabtu, 10.00–19.00',ket:'Melayani remaja akhir dan dewasa.',telp:'(021) 000-7707',wa:'0812-0000-7707',email:'admin@ruangtenang.example',alamat:'Jl. Kenanga No. 17, Jakarta Selatan'}],
aturan:[
{id:'a1',judul:'Saling Menghargai & Berempati',isi:'Tidak ada ruang untuk perundungan, nada meremehkan, atau membandingkan pencapaian akademis.'},
{id:'a2',judul:'Jaga Kerahasiaan & Privasi',isi:'Jangan membagikan informasi pribadi atau curahan hati teman ke luar platform demi rasa aman bersama.'},
{id:'a3',judul:'Bukan Pengganti Layanan Medis',isi:'Diskusi berfokus pada dukungan sesama. Hindari memberi diagnosis atau anjuran obat.'},
{id:'a4',judul:'Konten Positif & Aman',isi:'Hindari rincian yang dapat memicu trauma. Utamakan berbagi strategi koping yang sehat.'}]};
/* Data tambahan untuk tampilan staf: penulis/kurator dan tanggal pembaruan konten bawaan */
const META={
 edukasi:{'lelah-burnout':['Nareswari K., M.Psi.',-12],'kalimat-lembut':['Alia Paramitha, S.Psi.',-20],'menemani-teman':['Tim Fasilitator MindCare',-25],'napas-perlahan':['Tim Fasilitator MindCare',-9],'ritme-skripsi':['Alia Paramitha, S.Psi.',-15],'tidur-mood':['Budi Santoso, M.Psi.',-30],'batas-kerja':['Nareswari K., M.Psi.',-6],'jalan-santai':['Tim Fasilitator MindCare',-40],'tanda-stres':['Budi Santoso, M.Psi.',-3]},
 kegiatan:{}, rujukan:{}, aturan:{}};
const JENIS=['edukasi','kegiatan','rujukan','aturan'];
const toko=()=>{const s=muat(KEY,{});JENIS.forEach(j=>{s[j]=Object.assign({tambah:[],ubah:{},hapus:[]},s[j]||{})});return s};
const dasar=j=>(typeof DASAR[j]=='function'?DASAR[j]():DASAR[j]).map(x=>JSON.parse(JSON.stringify(x)));
function penulisBawaan(j,x){
 if(j=='edukasi')return(META.edukasi[x.id]||['Tim Fasilitator MindCare'])[0];
 if(j=='kegiatan')return x.narasumber;
 if(j=='rujukan')return 'Tim Kemitraan MindCare';
 return 'Tim Moderator MindCare'}
function tglBawaan(j,x,i){const m=j=='edukasi'&&META.edukasi[x.id];return hari(m?m[1]:-(4+i*3))}
/* Semua konten untuk staf, termasuk draf: setiap item diberi _status, _penulis, _diperbarui, _asal */
function semua(j){const s=toko()[j];
 const L=dasar(j).filter(x=>!s.hapus.includes(x.id)).map((x,i)=>{const u=s.ubah[x.id];const y=Object.assign(x,{_status:'Publik',_penulis:penulisBawaan(j,x),_diperbarui:tglBawaan(j,x,i),_asal:'bawaan'});return u?Object.assign(y,u):y});
 return [...s.tambah.filter(x=>!s.hapus.includes(x.id)).map(x=>JSON.parse(JSON.stringify(x))),...L]}
const ESC=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const escDalam=v=>typeof v=='string'?ESC(v):Array.isArray(v)?v.map(escDalam):v&&typeof v=='object'?Object.fromEntries(Object.entries(v).map(([k,w])=>[k,escDalam(w)])):v;
/* Konten yang tampil bagi Pengguna: hanya yang berstatus Publik. Edukasi dirender tanpa escape di halamannya, jadi teksnya di-escape di sini. */
function publik(j){const L=semua(j).filter(x=>x._status=='Publik');return j=='edukasi'?L.map(escDalam):L}
function simpan(j,item){const s=toko(),t=s[j];item=Object.assign({},item,{_diperbarui:hari(0)});
 if(dasar(j).some(x=>x.id==item.id)){t.ubah[item.id]=item}
 else{const i=t.tambah.findIndex(x=>x.id==item.id);if(i>=0)t.tambah[i]=item;else t.tambah.unshift(Object.assign(item,{_asal:'staf'}))}
 simpanLS(KEY,s);return item}
function hapus(j,id){const s=toko();if(!s[j].hapus.includes(id))s[j].hapus.push(id);s[j].tambah=s[j].tambah.filter(x=>x.id!=id);delete s[j].ubah[id];simpanLS(KEY,s)}
/* Isi artikel: blok paragraf <-> teks biasa ("## " = subjudul, "- " = daftar, "1. " = daftar bernomor) */
function isiKeTeks(isi){return(isi||[]).map(b=>typeof b=='string'?b:b.h?'## '+b.h:b.ul?b.ul.map(x=>'- '+x).join('\n'):b.ol?b.ol.map((x,i)=>(i+1)+'. '+x).join('\n'):'').join('\n\n')}
function teksKeIsi(t){return t.split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean).map(p=>{const L=p.split('\n').map(x=>x.trim());
 if(p.startsWith('## '))return{h:p.slice(3).trim()};
 if(L.every(x=>/^[-•]\s+/.test(x)))return{ul:L.map(x=>x.replace(/^[-•]\s+/,''))};
 if(L.every(x=>/^\d+[.)]\s+/.test(x)))return{ol:L.map(x=>x.replace(/^\d+[.)]\s+/,''))};
 return L.join(' ')})}
return{semua,publik,simpan,hapus,isiKeTeks,teksKeIsi,hari,MEET,DARING}})();
