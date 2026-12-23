// Login dan enkripsi.
// Tiap pengguna punya kunci sendiri. Admin dibuka dengan berkas di sini, pengguna lain dengan amplop terenkripsi dari server.
// Kunci = Argon2id(email + kata sandi + kode aktivasi 256-bit), dipecah dengan HKDF-SHA-512. Data diacak dengan AES-256-GCM.
// Kode aktivasi tidak ada di repositori ini, jadi kata sandi tidak bisa ditebak dari berkas publik.
{
// Halaman masuk tidak boleh ditempel di situs lain, supaya tidak dipakai mengelabui pengguna.
if(self!==top){document.body.textContent="Buka aplikasi ini langsung di siwidyatama.github.io/dashboard-kaprodi-si";throw Error("bingkai")}
const $=s=>document.querySelector(s),TOKO="kaprodi-si-aman",PERANGKAT="kaprodi-si-perangkat",te=new TextEncoder(),td=new TextDecoder();
const b64=u=>{let s="";for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const baca=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
// ---------- aktivasi perangkat ----------
const bersih=s=>((s||"").match(/[A-Za-z0-9_-]{43}(?![A-Za-z0-9_-])/)||[""])[0];
const hx=async s=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",te.encode(s)))].map(x=>x.toString(16).padStart(2,"0")).join("");
// Kode aktivasi disimpan per email, jadi satu komputer bisa dipakai beberapa orang.
const kodeAda=()=>{try{return Object.keys(localStorage).some(k=>k.startsWith(PERANGKAT))}catch(e){return false}},taruh=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const aktif=()=>{const m=location.hash.match(/^#aktivasi-(.+)/);if(m){const k=bersih(m[1]),u=(m[1].match(/\.([0-9a-f]{12})$/)||[])[1];history.replaceState(null,"",location.pathname);if(k){taruh(PERANGKAT+(u?"-"+u:""),k);if(u){$("#pesan").className="H";$("#pesan").textContent="Perangkat ini sudah aktif. Silakan masuk dengan email dan kata sandi Anda."}}}
 $("#kotak").hidden=kodeAda();$("#kode").required=!kodeAda()};
try{if(sessionStorage.getItem("pindah")){sessionStorage.removeItem("pindah");$("#pesan").className="K";$("#pesan").textContent="Akun Anda baru saja dipakai masuk di perangkat lain, jadi perangkat ini keluar otomatis. Masuk lagi di sini jika ingin memakai perangkat ini."}}catch(e){}
aktif();addEventListener("hashchange",()=>{if($("#masuk"))aktif()});
// Nomor versi di alamat memaksa browser mengambil berkas terbaru. Diambil dari alamat berkas ini sendiri.
const VER=new URL(document.currentScript.src).search;
// ---------- enkripsi ----------
let kL=null;
const turun=async(induk,info)=>crypto.subtle.deriveBits({name:"HKDF",hash:"SHA-512",salt:un(SANDI.g),info:te.encode(info)},induk,256);
const imp=u=>crypto.subtle.importKey("raw",u,"AES-GCM",false,["encrypt","decrypt"]),aes=async(induk,info)=>imp(await turun(induk,info));
const lepas=async(k,s)=>{const o=JSON.parse(s);return td.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:un(o.i)},k,un(o.d)))};
const bungkus=async(k,t)=>{const iv=crypto.getRandomValues(new Uint8Array(12));return JSON.stringify({kaprodi:2,i:b64(iv),d:b64(new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},k,te.encode(t))))})};
const tutup=t=>bungkus(kL,t),buka=s=>lepas(kL,s);
let antre=Promise.resolve(),toko=TOKO;
const simpan=d=>{const t=d&&JSON.stringify(d);return antre=antre.catch(()=>{}).then(async()=>{if(t)localStorage.setItem(toko,await tutup(t));else localStorage.removeItem(toko)})};
// Server hanya mengenal sidik email, token, dan amplop terenkripsi. Kata sandi tidak pernah dikirim.
// Tanda acak perangkat ini. Server menerima dua perangkat untuk tiap akun, satu yang aktif, kecuali ADMIN.
const tandaP=()=>{let v=baca("kaprodi-si-alat");if(!v){v=b64(crypto.getRandomValues(new Uint8Array(32)));taruh("kaprodi-si-alat",v)}return v};
const panggil=async(o,tahan)=>JSON.parse(await(await fetch(SANDI.s,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({...o,d:tandaP()}),credentials:"omit",referrerPolicy:"no-referrer",keepalive:!!tahan})).text());
const indukK=async(email,sandi,kode)=>{const m=await hashwasm.argon2id({password:te.encode([email,sandi,kode].join("\0")),salt:un(SANDI.g),parallelism:1,iterations:4,memorySize:65536,hashLength:64,outputType:"binary"}),k=await crypto.subtle.importKey("raw",m,"HKDF",false,["deriveBits"]);m.fill(0);return k},token=async k=>b64(new Uint8Array(await turun(k,"masuk")));
const muat=f=>new Promise((a,b)=>{const s=document.createElement("script");s.src=f;s.onload=a;s.onerror=b;document.body.append(s)});
const ALAT=(()=>{const u=navigator.userAgent;return[/Edg\//.test(u)?"Edge":/Firefox/.test(u)?"Firefox":/Chrome/.test(u)?"Chrome":/Safari/.test(u)?"Safari":"Browser",/Android/.test(u)?"Android":/iPhone|iPad/.test(u)?"iPhone":/Mac/.test(u)?"Mac":/Windows/.test(u)?"Windows":"Linux"].join(" di ")})();
let gagal=0;
$("#fm").addEventListener("submit",async e=>{e.preventDefault();const p=$("#pesan"),b=$("#go");b.disabled=true;p.className="mut";p.textContent="Memeriksa…";await new Promise(r=>setTimeout(r,60));
 try{const email=$("#user").value.trim().toLowerCase(),id=await hx(email),kE=PERANGKAT+"-"+id.slice(0,12),isi=$("#kotak").hidden?"":bersih($("#kode").value),kode=isi||baca(kE)||baca(PERANGKAT)||"";
  const induk=await indukK(email,$("#pass").value.normalize("NFKC"),kode);
  const h=new Uint8Array(await turun(induk,"cek"));let beda=0,sisa=0,U,kelola=null,kunci,berkas="data.enc",tok,kirim=null;un(SANDI.h).forEach((x,i)=>beda|=x^h[i]);
  if(!beda){kelola=JSON.parse(await lepas(await aes(induk,"data"),await(await fetch("kelola.enc"+VER,{cache:"no-cache"})).text()));kunci=kelola.kf;tok=kelola.tok;U={id:"admin",email,nama:"Dr. R.A.E. Virgana Targa Sapanji",role:"ADMIN"}}
  else{tok=await token(induk);const r=SANDI.s?await panggil({a:"masuk",id,t:tok,alat:ALAT}):{};
   if(r.env1){const uk=await imp(un(JSON.parse(await lepas(await aes(induk,"bungkus"),r.env1)).uk)),P=JSON.parse(await lepas(uk,r.env2));kunci=P.k;berkas=P.berkas;kirim=P.kirim||null;U={id,email,nama:P.nama,role:P.role,wali:P.wali};beda=0;const aw=TOKO+"-"+id.slice(0,12);toko=aw+"-"+(await hx(berkas)).slice(0,6);try{for(const k of Object.keys(localStorage))if(k.startsWith(aw)&&!k.startsWith(toko))localStorage.removeItem(k)}catch(e){}}
   else if(r.galat=="mati"){p.className="K";p.textContent="Maaf, aplikasi sedang maintenance. Silakan kembali lagi nanti. Terima kasih.";b.disabled=false;return}
   else if(r.galat=="perangkat"){p.className="R";p.textContent="Akun ini sudah dipakai di 2 perangkat, jadi perangkat ini belum bisa masuk. Minta ADMIN mengizinkan perangkat baru.";b.disabled=false;return}
   else if(r.galat=="blok"){p.className="R";p.textContent=`Ada aktivitas mencurigakan dari komputer, HP, atau laptop ini, yaitu terlalu banyak percobaan masuk yang gagal. Demi keamanan data mahasiswa, perangkat ini kami blokir sementara selama ${r.jam} jam, sampai ${new Date(r.sampai).toLocaleString("id-ID",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}. Jika ini Anda sendiri, hubungi si@widyatama.ac.id agar dibuka lebih cepat.`;b.disabled=false;return}
   else if(r.galat&&r.galat!="salah")throw 0
   sisa=r.sisa||0}
  if(beda){gagal++;if(!baca(kE)||gagal>2){$("#kotak").hidden=false;$("#ganti").hidden=!baca(kE)}for(let i=Math.min(60,2**gagal);i;i--){p.className="R";p.textContent=`Email, kata sandi, atau kode aktivasi salah.${sisa?` Sisa ${sisa} percobaan sebelum perangkat ini diblokir 8 jam.`:""} Coba lagi dalam ${i} detik.`;await new Promise(r=>setTimeout(r,1000))}
   p.textContent="Email, kata sandi, atau kode aktivasi salah."+(sisa?` Sisa ${sisa} percobaan sebelum perangkat ini diblokir 8 jam.`:"")+(baca(kE)?"":" Di perangkat baru, buka dulu tautan aktivasi Anda.");b.disabled=false;return}
  taruh(kE,kode);
  $("#pass").value="";kL=await aes(induk,"lokal");
  const awal=JSON.parse(await lepas(await imp(un(kunci)),await(await fetch(berkas+VER,{cache:"no-cache"})).text()));let data=null;const s=baca(toko);if(s)try{data=JSON.parse(await buka(s))}catch(e){}
  const LG=toko+"-log";
  self.KUNCI={data,awal,simpan,tutup,buka,user:U,kelola,kirim,alat:ALAT,
   api:async(o,tahan)=>{const r=await panggil({...o,id:U.id,t:tok},tahan);if(r.galat=="pindah"&&U.role!="ADMIN"){try{sessionStorage.setItem("pindah","1")}catch(e){}location.reload()}return r},
   antreLog:async l=>{if(l)taruh(LG,await tutup(JSON.stringify(l)));else try{return JSON.parse(await buka(baca(LG)))}catch(e){return[]}},
   sidik:hx,buka1:async(k,t)=>JSON.parse(await lepas(await imp(un(k)),t)),tutup1:async(k,o)=>bungkus(await imp(un(k)),JSON.stringify(o)),acak:n=>b64(crypto.getRandomValues(new Uint8Array(n))),
   paket:async(email,sandi,kode,uk)=>{const k=await indukK(email,sandi,kode);return{h:await hx(await token(k)),env1:await bungkus(await aes(k,"bungkus"),JSON.stringify({uk}))}}};
  $("#masuk").remove();$("#isi").hidden=false;document.body.style.padding="";await muat("menu.js"+VER);await muat("app.js"+VER);
  let w;const ulang=()=>{clearTimeout(w);w=setTimeout(()=>location.reload(),6e5)};for(const x of["pointerdown","keydown","scroll"])addEventListener(x,ulang,{passive:true});ulang();
 }catch(x){p.className="R";p.textContent="Tidak bisa masuk. Periksa internet, muat ulang halaman, lalu coba lagi.";b.disabled=false}});
$("#bHukum").addEventListener("click",()=>$("#hukum").showModal());$("#hkTutup").addEventListener("click",()=>$("#hukum").close());
$("#ganti").addEventListener("click",()=>{hx($("#user").value.trim().toLowerCase()).then(i=>{try{localStorage.removeItem(PERANGKAT+"-"+i.slice(0,12))}catch(e){}location.reload()})});
if("serviceWorker"in navigator&&location.protocol=="https:")navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
}
