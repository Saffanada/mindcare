/* MindCare - data dan logika forum komunitas yang dipakai bersama oleh halaman Forum (UC-06 s.d. UC-10)
   dan panel staf (UC-18 Meninjau Laporan). Semua postingan, komentar, dan laporan bawaan adalah data contoh.
   Data baru dari pengguna dan keputusan moderator disimpan di localStorage:
   mindcare_forum_postingan, mindcare_forum_komentar, mindcare_forum_peluk, mindcare_forum_simpan,
   mindcare_laporan (laporan dari pengguna), mindcare_moderasi (status dan keputusan moderator). */
const MCForum=(()=>{
const K={post:'mindcare_forum_postingan',kom:'mindcare_forum_komentar',peluk:'mindcare_forum_peluk',simpan:'mindcare_forum_simpan',lapor:'mindcare_laporan',mod:'mindcare_moderasi',gabung:'mindcare_komunitas_saya',profil:'mindcare_profil'};
const muat=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const simpanLS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lalu=m=>new Date(Date.now()-m*60000).toISOString();

const KOMUNITAS=[
 {id:'academic',nama:'Academic Stress Support',label:'Ruang Sebaya Mahasiswa & Akademik',ico:'cap',anggota:2450,aktif:18,ringkas:'Ruang aman untuk berbagi tekanan kuliah, skripsi, dan kecemasan tentang masa depan.',topik:['Skripsi & Tesis','Beban Kuliah','Ujian & Presentasi','Manajemen Waktu']},
 {id:'anxiety',nama:'Anxiety Support Group',label:'Ruang Sebaya Kecemasan',ico:'wind',anggota:1890,aktif:24,ringkas:'Saling berbagi cara menghadapi kecemasan harian, pemicu panik, dan latihan menenangkan diri.',topik:['Kecemasan Sosial','Grounding','Overthinking','Wawancara & Presentasi']},
 {id:'burnout',nama:'Burnout Recovery',label:'Ruang Pemulihan Energi',ico:'batt',anggota:1320,aktif:12,ringkas:'Ruang pemulihan bagi mahasiswa dan pekerja yang kehabisan energi dan butuh menata ulang batas.',topik:['Batasan Kerja','Kelelahan Emosional','Istirahat','Motivasi']},
 {id:'healthy',nama:'Healthy Lifestyle Community',label:'Ruang Kebiasaan Sehat',ico:'leaf',anggota:980,aktif:8,ringkas:'Membangun kebiasaan harian yang menyehatkan pikiran dan tubuh: tidur, gerak ringan, dan menulis jurnal.',topik:['Pola Tidur','Gerak Ringan','Journaling','Makan Teratur']}];

/* Penulis: anon=true tampil sebagai "Anonim". akun = kode internal yang hanya dilihat staf (UC-09). */
const A=(label,akun)=>({nama:'Anonim',anon:true,label,akun});
const N=(nama,label,akun)=>({nama,anon:false,label,akun});
const POST=[
 {id:'p-a1',k:'academic',jenis:'Pertanyaan',topik:'Skripsi & Tesis',penulis:A('Mahasiswa Akhir','#A118'),waktu:lalu(120),peluk:42,judul:'Stuck di bab 4 analisis data, ada tips agar tidak panic attack saat revisi?',
  isi:['Sudah hampir seminggu ini setiap buka laptop dan file SPSS, dada rasanya berdebar kencang dan tangan gemetar ringan. Rasanya seperti ada dinding besar yang menghalangi pikiran untuk fokus.','Dosen pembimbing sebenarnya cukup baik, tapi ekspektasi terhadap diri sendiri terlalu tinggi sampai membuatku takut membuat kesalahan sekecil apa pun. Bagaimana teman-teman di sini mengatasi momen "membeku" seperti ini saat sedang mengejar tenggat?']},
 {id:'p-a2',k:'academic',jenis:'Cerita',topik:'Beban Kuliah',penulis:N('Dian S.','Mahasiswa Semester 6','#D204'),waktu:lalu(240),peluk:31,judul:'Merasa tertinggal dibanding teman seangkatan yang sudah magang',
  isi:['Kadang buka LinkedIn atau grup angkatan bikin overthinking hebat. Banyak yang sudah keterima di program bergengsi, sementara aku masih harus mengulang 2 mata kuliah prasyarat.','Mencoba mengingatkan diri bahwa tiap orang punya linimasa sendiri, tapi tetap saja ada rasa sepi yang menghampiri di malam hari.']},
 {id:'p-a3',k:'academic',jenis:'Cerita',topik:'Ujian & Presentasi',penulis:A('Tingkat 2','#A205'),waktu:lalu(1500),peluk:55,judul:'Menenangkan tremor tangan sebelum giliran presentasi proposal',
  isi:['Tadi pagi berhasil melewati presentasi dengan metode grounding 5-4-3-2-1 yang disarankan di sini kemarin. Tangan sempat dingin dan bergetar, tapi waktu menyentuh permukaan meja kayu dan menarik napas perlahan 4 detik, detak jantung jadi jauh lebih tenang.','Terima kasih banyak teman-teman sudah menyemangati!']},
 {id:'p-a4',k:'academic',jenis:'Cerita',topik:'Skripsi & Tesis',penulis:N('Bimbel Kilat','Akun baru','#B077'),waktu:lalu(300),peluk:0,judul:'Skripsi selesai 2 minggu, dijamin!',
  isi:['Promo bimbingan skripsi kilat garansi nilai A, hubungi WA 0812-xxxx-xxxx sekarang juga. Slot terbatas, transfer dulu baru dibantu.']},
 {id:'p-c1',k:'anxiety',jenis:'Pertanyaan',topik:'Wawancara & Presentasi',penulis:A('First Jobber','#A311'),waktu:lalu(180),peluk:27,judul:'Cara kalian menghadapi deg-degan sebelum wawancara kerja pertama?',
  isi:['Minggu depan ada wawancara kerja pertamaku. Setiap membayangkannya, perut rasanya mulas dan pikiran langsung membayangkan skenario terburuk.','Apa yang biasanya kalian lakukan malam sebelum wawancara supaya bisa tidur?']},
 {id:'p-c2',k:'anxiety',jenis:'Cerita',topik:'Grounding',penulis:N('Dimas K.','Junior Developer','#D145'),waktu:lalu(400),peluk:38,judul:'Teknik grounding menolongku di kereta yang penuh sesak',
  isi:['Tadi pagi sempat cemas berat di kereta yang penuh. Aku coba menyebut lima benda yang terlihat, empat suara yang terdengar, dan seterusnya. Pelan-pelan napas kembali teratur.','Belum sempurna, tapi rasanya lega bisa melewati pagi ini tanpa turun di tengah jalan.']},
 {id:'p-b1',k:'burnout',jenis:'Cerita',topik:'Kelelahan Emosional',penulis:A('Pekerja Muda','#A402'),waktu:lalu(70),peluk:12,judul:'Capek banget dan nggak tahu harus cerita ke siapa',
  isi:['Akhir-akhir ini aku merasa sangat lelah, pulang kerja langsung diam di kamar. Rasanya semua usaha sia-sia dan aku nggak tahu harus cerita ke siapa.']},
 {id:'p-b2',k:'burnout',jenis:'Cerita',topik:'Batasan Kerja',penulis:N('Nadia R.','Staf Administrasi','#N233'),waktu:lalu(600),peluk:46,judul:'Belajar bilang "tidak" untuk lembur tambahan',
  isi:['Minggu ini aku pertama kali menolak tambahan pekerjaan di luar jam kerja. Deg-degan, tapi atasan ternyata menerima dengan baik.','Ternyata batas yang jelas justru membuatku lebih fokus di jam kerja.']},
 {id:'p-d1',k:'healthy',jenis:'Cerita',topik:'Gerak Ringan',penulis:N('Yoga P.','Alumni','#Y310'),waktu:lalu(900),peluk:22,judul:'Jalan pagi 10 menit ternyata bikin mood lebih stabil',
  isi:['Sudah dua minggu aku jalan kaki 10 menit setiap pagi sebelum mulai kerja. Tidak ada target langkah, hanya keluar rumah dan melihat langit.','Rasanya pikiran jadi lebih jernih dan aku lebih jarang uring-uringan di siang hari.']},
 {id:'p-x1',k:'academic',jenis:'Cerita',topik:'Manajemen Waktu',penulis:A('Mahasiswa','#A499'),waktu:lalu(160),peluk:0,dihapusPenulis:true,judul:'(Postingan dihapus penulis)',isi:['Konten ini sudah dihapus oleh penulisnya.']}];

const KOM=[
 {id:'c-a1-1',post:'p-a1',penulis:N('Dian S.','Semester 6','#D204'),waktu:lalu(60),peluk:9,isi:'Halo teman! Aku pernah di titik yang sama bulan lalu. Yang membantuku adalah teknik 10 menit: buka laptop, set timer 10 menit hanya untuk baca 1 paragraf tanpa target edit. Setelah timer bunyi, istirahat jalan kaki sebentar. Jangan paksa langsung selesai.'},
 {id:'c-a1-2',post:'p-a1',penulis:A('Mahasiswa Akhir','#A118'),penulisPost:true,waktu:lalu(55),peluk:4,isi:'Terima kasih banyak Dian, rasanya lega mendengar ini bukan cuma aku yang mengalami. Aku akan coba pasang timer sekarang untuk satu paragraf dulu.'},
 {id:'c-a1-3',post:'p-a1',penulis:N('KawanSebaya_98','Mahasiswa Magister','#K098'),waktu:lalu(45),peluk:14,isi:'Coba teknik 5-4-3-2-1 grounding kalau mulai berdebar. Jauhkan laptop sebentar 15 menit, jalan kaki keliling kos. Semangat!'},
 {id:'c-a1-4',post:'p-a1',penulis:A('Anggota','#A132'),waktu:lalu(35),peluk:0,isi:'Daripada buang uang ke psikolog, coba konsumsi kapsul herbal penenang ini aja kak. Link pembelian di bio saya, dijamin langsung hilang cemasnya dalam 3 hari.'},
 {id:'c-a1-5',post:'p-a1',penulis:N('Rian_F','Fresh Graduate','#R552'),waktu:lalu(25),peluk:6,isi:'Setuju sama saran grounding. Kalau kampus punya unit konseling mahasiswa, coba dimanfaatkan juga, biasanya gratis.'},
 {id:'c-a2-1',post:'p-a2',penulis:A('Anggota','#A210'),waktu:lalu(90),peluk:0,isi:'Halah cuma tugas akhir aja kok cengeng banget, angkatan dulu jauh lebih berat dan nggak ada yang mengeluh.'},
 {id:'c-a2-2',post:'p-a2',penulis:N('Yoga Pratama','Alumni','#Y310'),waktu:lalu(80),peluk:11,isi:'Aku juga lulus lebih lambat dari teman-teman dan sekarang baik-baik saja. Linimasamu tetap berharga.'},
 {id:'c-a3-1',post:'p-a3',penulis:N('Dian S.','Semester 6','#D204'),waktu:lalu(1400),peluk:8,isi:'Ikut senang! Terima kasih sudah berbagi, aku simpan tekniknya untuk sidang nanti.'},
 {id:'c-a3-2',post:'p-a3',penulis:A('Anggota','#A422'),waktu:lalu(1300),peluk:0,isi:'Presentasi gitu doang kok gemeteran, lebay banget sih. Mending nggak usah kuliah kalau mentalnya lemah.'},
 {id:'c-c1-1',post:'p-c1',penulis:N('Dimas K.','Junior Developer','#D145'),waktu:lalu(150),peluk:9,isi:'Aku menyiapkan tiga cerita pengalaman yang mau kuceritakan, lalu menuliskannya di kertas. Setelah itu sengaja tidak dibuka lagi sampai pagi.'},
 {id:'c-c1-2',post:'p-c1',penulis:A('Anggota','#A889'),waktu:lalu(1600),peluk:0,isi:'Isi survei berbayar di tautan ini dan langsung dapat saldo jutaan! Kirim ke semua grup ya.'},
 {id:'c-b1-1',post:'p-b1',penulis:N('Nadia R.','Staf Administrasi','#N233'),waktu:lalu(50),peluk:7,isi:'Terima kasih sudah berani bercerita di sini. Kamu tidak sendirian. Kalau mau, ceritakan pelan-pelan apa yang paling berat minggu ini.'},
 {id:'c-b2-1',post:'p-b2',penulis:A('Anggota','#A377'),waktu:lalu(320),peluk:1,isi:'Tidur 2 jam sehari cukup kok kalau minum kopi dan minuman energi tiap 4 jam. Aku sudah begitu setahun.'},
 {id:'c-b2-2',post:'p-b2',penulis:N('Dimas K.','Junior Developer','#D145'),waktu:lalu(500),peluk:5,isi:'Keren! Aku juga sedang belajar menolak dengan sopan.'},
 {id:'c-d1-1',post:'p-d1',penulis:A('Anggota','#A764'),waktu:lalu(2900),peluk:0,isi:'Teori doang, jalan kaki nggak ngaruh apa-apa. Yang percaya beginian berarti gampang dibohongi.'}];

const ALASAN=[
 ['Informasi menyesatkan','Saran medis keliru, klaim obat tanpa dasar, atau misinformasi.'],
 ['Konten mengganggu','Spam, promosi tak berizin, atau pesan berulang.'],
 ['Interaksi tidak sesuai','Komentar meremehkan, perundungan, atau perilaku kasar.'],
 ['Lainnya','Pelanggaran aturan ruang komunitas lainnya.']];
const TINDAKAN={biarkan:'Biarkan konten',sembunyikan:'Sembunyikan konten',peringatan:'Beri peringatan formal',tangguhkan:'Tangguhkan pengguna (7 hari)',tutup:'Laporan ditutup (konten sudah dihapus)'};
const MELANGGAR=['sembunyikan','peringatan','tangguhkan'];

/* Laporan bawaan. Status: menunggu | ditinjau | selesai */
const LAPORAN=[
 {id:'LAP-1082',target:{tipe:'komentar',id:'c-a1-4'},alasan:'Informasi menyesatkan',detail:'Pengguna ini membagikan tautan jualan produk obat/suplemen tidak berizin dan mengklaim bisa menyembuhkan gangguan panik secara instan tanpa perlu bantuan profesional.',pelapor:'#4489',waktu:lalu(12),status:'menunggu'},
 {id:'LAP-1081',target:{tipe:'komentar',id:'c-a3-2'},alasan:'Interaksi tidak sesuai',detail:'Komentar merendahkan penulis yang sedang berbagi pengalaman cemas.',pelapor:'#4422',waktu:lalu(35),status:'menunggu'},
 {id:'LAP-1080',target:{tipe:'komentar',id:'c-a2-1'},alasan:'Interaksi tidak sesuai',detail:'Meremehkan perasaan anggota lain.',pelapor:'#1210',waktu:lalu(52),status:'menunggu'},
 {id:'LAP-1079',target:{tipe:'postingan',id:'p-b1'},alasan:'Lainnya',detail:'Penulis terdengar sangat putus asa. Mungkin butuh dukungan segera dari fasilitator.',pelapor:'#3115',waktu:lalu(60),status:'menunggu',krisis:true},
 {id:'LAP-1077',target:{tipe:'postingan',id:'p-x1'},alasan:'Informasi menyesatkan',detail:'Postingan berisi klaim diet ekstrem untuk menghilangkan cemas.',pelapor:'#2051',waktu:lalu(150),status:'menunggu'},
 {id:'LAP-1078',target:{tipe:'postingan',id:'p-a4'},alasan:'Konten mengganggu',detail:'Promosi jasa joki skripsi berbayar.',pelapor:'#0703',waktu:lalu(280),status:'ditinjau',peninjau:'Dimas (Moderator)'},
 {id:'LAP-1075',target:{tipe:'komentar',id:'c-b2-1'},alasan:'Informasi menyesatkan',detail:'Menganjurkan kurang tidur dan minuman energi berlebihan.',pelapor:'#0889',waktu:lalu(310),status:'ditinjau',peninjau:'Sarah (Moderator)'},
 {id:'LAP-1069',target:{tipe:'komentar',id:'c-c1-2'},alasan:'Konten mengganggu',detail:'Spam tautan survei berbayar.',pelapor:'#1932',waktu:lalu(1590),status:'selesai',keputusan:{tindakan:'sembunyikan',catatan:'Tautan komersial disembunyikan, edukasi santun dikirim ke penulis.',oleh:'Dimas (Moderator)',waktu:lalu(1500),notifikasi:true}},
 {id:'LAP-1064',target:{tipe:'komentar',id:'c-d1-1'},alasan:'Interaksi tidak sesuai',detail:'Merendahkan anggota yang berbagi kebiasaan sehat.',pelapor:'#2740',waktu:lalu(2880),status:'selesai',keputusan:{tindakan:'peringatan',catatan:'Panduan etika berdiskusi dikirim, komentar dihapus.',oleh:'Sarah (Moderator)',waktu:lalu(2700),notifikasi:true}},
 {id:'LAP-1060',target:{tipe:'komentar',id:'c-c1-1'},alasan:'Lainnya',detail:'Saya kira ini promosi.',pelapor:'#3007',waktu:lalu(3100),status:'selesai',keputusan:{tindakan:'biarkan',catatan:'Laporan tidak terbukti. Komentar berisi pengalaman pribadi yang suportif.',oleh:'Sarah (Moderator)',waktu:lalu(3000),notifikasi:false}}];

/* ---------- Identitas pengguna yang sedang masuk ---------- */
const saya=()=>{const p=Object.assign({nama:'Raka Pratama',anonim:true},muat(K.profil,{}));return{nama:p.nama,anonimBawaan:p.anonim!==false,akun:'#R001',label:'Mahasiswa'}};

/* ---------- Komunitas ---------- */
const komunitas=id=>KOMUNITAS.find(k=>k.id==id);
const komunitasNama=n=>KOMUNITAS.find(k=>k.nama==n);
const fmt=n=>n.toLocaleString('id-ID');
const anggota=id=>{const k=komunitas(id);return!!k&&muat(K.gabung,[]).some(x=>x.n==k.nama)};
function gabung(id){const k=komunitas(id);const L=muat(K.gabung,[]);if(!L.some(x=>x.n==k.nama)){L.push({n:k.nama,m:fmt(k.anggota)+' anggota',ico:k.ico});simpanLS(K.gabung,L)}}
function keluar(id){const k=komunitas(id);simpanLS(K.gabung,muat(K.gabung,[]).filter(x=>x.n!=k.nama))}

/* ---------- Moderasi ---------- */
const mod=()=>muat(K.mod,{});
function laporan(){const M=mod();
 return [...muat(K.lapor,[]),...LAPORAN].map(l=>{const x=JSON.parse(JSON.stringify(l)),m=M[x.id];if(m){if(m.status)x.status=m.status;if(m.peninjau)x.peninjau=m.peninjau;if(m.keputusan)x.keputusan=m.keputusan}
  const t=target(x);x.komunitas=t.k?t.k.nama:'-';x.kid=t.k?t.k.id:'';return x}).sort((a,b)=>b.waktu.localeCompare(a.waktu))}
const satuLaporan=id=>laporan().find(l=>l.id==id);
/* Konten disembunyikan bila ada laporan selesai dengan tindakan yang melanggar */
function tersembunyi(id){return laporan().some(l=>l.target.id==id&&l.status=='selesai'&&l.keputusan&&MELANGGAR.includes(l.keputusan.tindakan))}
function tandaiDitinjau(id,oleh){const M=mod();const l=satuLaporan(id);if(!l||l.status!='menunggu')return;M[id]=Object.assign(M[id]||{},{status:'ditinjau',peninjau:oleh});simpanLS(K.mod,M)}
function putuskan(id,kep){const M=mod();M[id]=Object.assign(M[id]||{},{status:'selesai',keputusan:Object.assign({waktu:new Date().toISOString()},kep)});simpanLS(K.mod,M)}
function eskalasi(id,oleh){const M=mod();M[id]=Object.assign(M[id]||{},{status:'ditinjau',peninjau:oleh,eskalasi:new Date().toISOString()});simpanLS(K.mod,M)}
const dieskalasi=id=>!!(mod()[id]||{}).eskalasi;
/* Riwayat akun penulis: dihitung dari postingan, komentar, dan keputusan moderasi */
function riwayatAkun(akun){const P=semuaPost().filter(p=>p.penulis.akun==akun),C=semuaKomentar().filter(c=>c.penulis.akun==akun);
 const L=laporan().filter(l=>{const t=target(l);return t.item&&t.item.penulis.akun==akun});
 const pel=L.filter(l=>l.status=='selesai'&&l.keputusan&&MELANGGAR.includes(l.keputusan.tindakan));
 return{postingan:P.length,komentar:C.length,laporan:L.length,pelanggaran:pel.length,ditangguhkan:pel.some(l=>l.keputusan.tindakan=='tangguhkan')}}

/* ---------- Postingan & komentar ---------- */
const semuaPost=()=>[...muat(K.post,[]),...POST];
const semuaKomentar=()=>{const U=muat(K.kom,[]);return[...KOM,...U]};
function target(l){const t=l.target;let item=null,post=null;
 if(t.tipe=='postingan'){item=post=semuaPost().find(p=>p.id==t.id)}
 else{item=semuaKomentar().find(c=>c.id==t.id);post=item&&semuaPost().find(p=>p.id==item.post)}
 return{tipe:t.tipe,item,post,k:post&&komunitas(post.k),dihapus:!item||!!(post&&post.dihapusPenulis&&t.tipe=='postingan')}}
const jumlahPeluk=x=>(x.peluk||0)+(muat(K.peluk,[]).includes(x.id)?1:0);
const sudahPeluk=id=>muat(K.peluk,[]).includes(id);
function togglePeluk(id){const L=muat(K.peluk,[]);const on=!L.includes(id);simpanLS(K.peluk,on?[...L,id]:L.filter(x=>x!=id));return on}
const tersimpan=id=>muat(K.simpan,[]).includes(id);
function toggleSimpan(id){const L=muat(K.simpan,[]);const on=!L.includes(id);simpanLS(K.simpan,on?[...L,id]:L.filter(x=>x!=id));return on}
const komentar=postId=>semuaKomentar().filter(c=>c.post==postId).map(c=>Object.assign(c,{_sembunyi:tersembunyi(c.id)})).sort((a,b)=>a.waktu.localeCompare(b.waktu));
function postingan(kid){return semuaPost().filter(p=>p.k==kid&&!p.dihapusPenulis).map(p=>Object.assign(p,{_sembunyi:tersembunyi(p.id),_komentar:komentar(p.id).filter(c=>!c._sembunyi).length})).sort((a,b)=>b.waktu.localeCompare(a.waktu))}
function post(id){const p=semuaPost().find(x=>x.id==id);if(!p)return null;return Object.assign(p,{_sembunyi:tersembunyi(p.id)})}
function tambahPost(d){const s=saya();const p={id:'u'+Date.now(),k:d.k,jenis:d.jenis,topik:d.topik,judul:d.judul,isi:d.isi.split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean),penulis:d.anonim?{nama:'Anonim',anon:true,label:s.label,akun:s.akun}:{nama:s.nama,anon:false,label:s.label,akun:s.akun},waktu:new Date().toISOString(),peluk:0,milikSaya:true};
 simpanLS(K.post,[p,...muat(K.post,[])]);return p}
function tambahKomentar(postId,teks,anonim){const s=saya();const c={id:'uc'+Date.now(),post:postId,penulis:anonim?{nama:'Anonim',anon:true,label:s.label,akun:s.akun}:{nama:s.nama,anon:false,label:s.label,akun:s.akun},waktu:new Date().toISOString(),peluk:0,isi:teks,milikSaya:true};
 simpanLS(K.kom,[...muat(K.kom,[]),c]);return c}

/* ---------- Tampilan bersama ---------- */
function waktuLalu(iso){const m=Math.max(0,Math.round((Date.now()-new Date(iso))/60000));
 if(m<1)return'baru saja';if(m<60)return m+' menit lalu';const j=Math.round(m/60);if(j<24)return j+' jam lalu';const h=Math.round(j/24);return h==1?'Kemarin':h+' hari lalu'}
const tglJam=iso=>{const d=new Date(iso);return d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})+', '+d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})+' WIB'};
function avatar(p,besar){const s=besar?'width:44px;height:44px':'';return p.anon?`<span class="fav an" style="${s}"><i data-i="eyeoff"></i></span>`:`<span class="fav" style="${s}">${esc(p.nama.trim().charAt(0).toUpperCase())}</span>`}

/* ---------- Modal Laporkan Konten (UC-10) ---------- */
let modalLapor=null,targetLapor=null,selesaiLapor=null;
function siapkanModal(){if(modalLapor)return;
 modalLapor=document.createElement('div');modalLapor.className='mdl';modalLapor.id='mdlLapor';modalLapor.setAttribute('role','dialog');modalLapor.setAttribute('aria-modal','true');modalLapor.setAttribute('aria-labelledby','lp-judul');
 modalLapor.innerHTML=`<div class="mdl-box sm fr-lapor"><div class="mdl-h"><div style="display:flex;gap:14px"><span class="fr-ic pc"><i data-i="shield"></i></span><div><h2 id="lp-judul">Laporkan Konten</h2><p class="sub">Bantu kami menjaga komunitas tetap aman.</p></div></div><button class="mdl-x" data-tutup aria-label="Tutup">×</button></div>
 <div class="fld" data-f="alasan"><span>Pilih alasan pelaporan:</span><div class="fr-alasan" role="radiogroup">${ALASAN.map(a=>`<button type="button" role="radio" aria-checked="false" data-v="${a[0]}"><span class="rb"></span><span><b>${a[0]}</b><small>${a[1]}</small></span></button>`).join('')}</div><div class="err">Pilih salah satu alasan pelaporan.</div></div>
 <label class="fld"><span style="display:flex;justify-content:space-between">Detail tambahan <em style="margin-left:4px">(opsional)</em><em id="lp-cnt" style="margin-left:auto">0 / 300</em></span><textarea id="lp-detail" maxlength="300" placeholder="Tambahkan konteks untuk moderator..."></textarea></label>
 <div class="note" style="margin-top:4px"><i data-i="lock"></i><span>Laporanmu rahasia. Penulis tidak akan tahu siapa yang melapor. Moderator akan meninjaunya dalam 24 jam.</span></div>
 <div class="mdl-f" style="border:0"><button class="btn ghost" type="button" data-tutup>Batal</button><button class="btn fr-coklat" type="button" id="lp-kirim">Kirim Laporan</button></div></div>`;
 document.body.append(modalLapor);icons(modalLapor);
 const tutup=()=>{modalLapor.classList.remove('open');document.body.style.overflow=''};
 modalLapor.addEventListener('click',e=>{if(e.target==modalLapor||e.target.closest('[data-tutup]'))tutup();
  const r=e.target.closest('.fr-alasan button');if(r){modalLapor.querySelectorAll('.fr-alasan button').forEach(b=>{b.classList.toggle('on',b==r);b.setAttribute('aria-checked',b==r)});modalLapor.querySelector('[data-f="alasan"]').classList.remove('bad')}});
 document.addEventListener('keydown',e=>{if(e.key=='Escape'&&modalLapor.classList.contains('open'))tutup()});
 modalLapor.querySelector('#lp-detail').addEventListener('input',e=>{modalLapor.querySelector('#lp-cnt').textContent=e.target.value.length+' / 300'});
 modalLapor.querySelector('#lp-kirim').onclick=()=>{const on=modalLapor.querySelector('.fr-alasan .on');
  if(!on){modalLapor.querySelector('[data-f="alasan"]').classList.add('bad');return}
  const L=muat(K.lapor,[]);const n=Math.max(1082,...laporan().map(l=>+l.id.split('-')[1]))+1;
  L.unshift({id:'LAP-'+n,target:targetLapor,alasan:on.dataset.v,detail:modalLapor.querySelector('#lp-detail').value.trim(),pelapor:saya().akun,waktu:new Date().toISOString(),status:'menunggu',dariSaya:true});
  simpanLS(K.lapor,L);tutup();toast('Laporan terkirim. Moderator akan meninjaunya dalam 24 jam.');selesaiLapor&&selesaiLapor()}}
function laporkan(tipe,id,cb){siapkanModal();
 /* Exceptional 2: konten yang sama sudah pernah dilaporkan dan masih ditinjau */
 if(laporan().some(l=>l.dariSaya&&l.target.id==id&&l.status!='selesai')){toast('Kamu sudah melaporkan konten ini. Laporan sebelumnya sedang ditinjau moderator.');return}
 targetLapor={tipe,id};selesaiLapor=cb;
 modalLapor.querySelectorAll('.fr-alasan button').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-checked','false')});modalLapor.querySelector('[data-f="alasan"]').classList.remove('bad');
 modalLapor.querySelector('#lp-detail').value='';modalLapor.querySelector('#lp-cnt').textContent='0 / 300';
 modalLapor.classList.add('open');document.body.style.overflow='hidden';modalLapor.querySelector('.fr-alasan button').focus()}

return{KOMUNITAS,ALASAN,TINDAKAN,MELANGGAR,komunitas,komunitasNama,anggota,gabung,keluar,fmt,saya,
 postingan,post,komentar,tambahPost,tambahKomentar,jumlahPeluk,sudahPeluk,togglePeluk,tersimpan,toggleSimpan,
 laporan,satuLaporan,target,tersembunyi,tandaiDitinjau,putuskan,eskalasi,dieskalasi,riwayatAkun,
 laporkan,waktuLalu,tglJam,avatar,esc}})();
