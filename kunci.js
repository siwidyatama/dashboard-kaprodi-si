// Login dan enkripsi.
// Kunci = Argon2id(email + kata sandi + kode aktivasi 256-bit), dipecah dengan HKDF-SHA-512. Data diacak dengan AES-256-GCM.
// Kode aktivasi tidak ada di repositori ini, jadi kata sandi tidak bisa ditebak dari berkas publik.
{
const $=s=>document.querySelector(s),TOKO="kaprodi-si-aman",PERANGKAT="kaprodi-si-perangkat",te=new TextEncoder(),td=new TextDecoder();
const b64=u=>{let s="";for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const baca=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
// ---------- aktivasi perangkat ----------
const bersih=s=>((s||"").match(/[A-Za-z0-9_-]{43}(?![A-Za-z0-9_-])/)||[""])[0];
const aktif=()=>{const m=location.hash.match(/^#aktivasi-(.+)/);if(m){const k=bersih(m[1]);history.replaceState(null,"",location.pathname);if(k)try{localStorage.setItem(PERANGKAT,k)}catch(e){}}
 $("#kotak").hidden=!!baca(PERANGKAT);$("#kode").required=!baca(PERANGKAT)};
aktif();addEventListener("hashchange",()=>{if($("#masuk"))aktif()});
// Nomor versi di alamat memaksa browser mengambil berkas terbaru. Diambil dari alamat berkas ini sendiri.
const VER=new URL(document.currentScript.src).search;
// ---------- enkripsi ----------
let kL=null;
const turun=async(induk,info)=>crypto.subtle.deriveBits({name:"HKDF",hash:"SHA-512",salt:un(SANDI.g),info:te.encode(info)},induk,256);
const aes=async(induk,info)=>crypto.subtle.importKey("raw",await turun(induk,info),"AES-GCM",false,["encrypt","decrypt"]);
const lepas=async(k,s)=>{const o=JSON.parse(s);return td.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:un(o.i)},k,un(o.d)))};
const tutup=async t=>{const iv=crypto.getRandomValues(new Uint8Array(12));return JSON.stringify({kaprodi:2,i:b64(iv),d:b64(new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},kL,te.encode(t))))})};
const buka=s=>lepas(kL,s);
let antre=Promise.resolve();
const simpan=d=>{const t=d&&JSON.stringify(d);return antre=antre.catch(()=>{}).then(async()=>{if(t)localStorage.setItem(TOKO,await tutup(t));else localStorage.removeItem(TOKO)})};
const muat=f=>new Promise((a,b)=>{const s=document.createElement("script");s.src=f;s.onload=a;s.onerror=b;document.body.append(s)});
let gagal=0;
$("#fm").addEventListener("submit",async e=>{e.preventDefault();const p=$("#pesan"),b=$("#go");b.disabled=true;p.className="mut";p.textContent="Memeriksa…";await new Promise(r=>setTimeout(r,60));
 try{const lama=baca(PERANGKAT),kode=lama||bersih($("#kode").value);
  const m=await hashwasm.argon2id({password:te.encode([$("#user").value.trim().toLowerCase(),$("#pass").value.normalize("NFKC"),kode].join("\0")),salt:un(SANDI.g),parallelism:1,iterations:4,memorySize:65536,hashLength:64,outputType:"binary"});
  const induk=await crypto.subtle.importKey("raw",m,"HKDF",false,["deriveBits"]);m.fill(0);
  const h=new Uint8Array(await turun(induk,"cek"));let beda=0;un(SANDI.h).forEach((x,i)=>beda|=x^h[i]);
  if(beda){gagal++;for(let i=Math.min(60,2**gagal);i;i--){p.className="R";p.textContent=`Email, kata sandi, atau kode aktivasi salah. Coba lagi dalam ${i} detik.`;await new Promise(r=>setTimeout(r,1000))}
   p.textContent="Email, kata sandi, atau kode aktivasi salah.";if(lama&&gagal>2){$("#kotak").hidden=false;$("#ganti").hidden=false}b.disabled=false;return}
  if(!lama)try{localStorage.setItem(PERANGKAT,kode)}catch(e){}
  $("#pass").value="";kL=await aes(induk,"lokal");
  const awal=JSON.parse(await lepas(await aes(induk,"data"),await(await fetch("data.enc"+VER,{cache:"no-cache"})).text()));let data=null;const s=baca(TOKO);if(s)try{data=JSON.parse(await buka(s))}catch(e){}
  self.KUNCI={data,awal,simpan,tutup,buka};$("#masuk").remove();$("#isi").hidden=false;document.body.style.padding="";await muat("menu.js"+VER);await muat("app.js"+VER);
  let w;const ulang=()=>{clearTimeout(w);w=setTimeout(()=>location.reload(),6e5)};for(const x of["pointerdown","keydown","scroll"])addEventListener(x,ulang,{passive:true});ulang();
 }catch(x){p.className="R";p.textContent="Tidak bisa masuk. Periksa internet, muat ulang halaman, lalu coba lagi.";b.disabled=false}});
$("#ganti").addEventListener("click",()=>{try{localStorage.removeItem(PERANGKAT)}catch(e){}location.reload()});
if("serviceWorker"in navigator&&location.protocol=="https:")navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
}
