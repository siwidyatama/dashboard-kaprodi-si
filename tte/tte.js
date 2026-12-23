// Membuat PDF dari halaman laporan dan menandatanganinya di perangkat ini. Kunci privat tidak pernah dikirim ke mana pun.
{
const V=new URL(document.currentScript.src).search,muat=f=>new Promise((a,b)=>{const s=document.createElement("script");s.src="tte/"+f+V;s.onload=a;s.onerror=()=>b(new Error("Berkas "+f+" gagal dimuat"));document.head.append(s)});
let siap=null;const F={},kode={};
const mulai=()=>siap=siap||(async()=>{for(const f of["forge.min.js","pdf-lib.min.js","fontkit.min.js","qrcode.js"])await muat(f);await Promise.all([400,600,700,800].map(async w=>{const r=await fetch(`tte/jakarta-${w}.ttf`+V);if(!r.ok)throw new Error("Huruf gagal dimuat");F[w]=new Uint8Array(await r.arrayBuffer());kode[w]=fontkit.create(F[w])}))})().catch(e=>{siap=null;throw e});
const biner=u=>{let s="";for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return s};
// Membuka berkas .p12. Melempar "sandi" bila kata sandinya salah.
const buka=async(u8,sandi)=>{await mulai();let p;try{p=forge.pkcs12.pkcs12FromAsn1(forge.asn1.fromDer(biner(u8)),false,sandi)}catch(e){throw new Error(/mac|password|decrypt|invalid/i.test(e.message)?"Kata sandi sertifikat salah, atau berkasnya rusak.":"Berkas ini tidak bisa dibaca: "+e.message)}
 const o=forge.pki.oids,ks=[...(p.getBags({bagType:o.pkcs8ShroudedKeyBag})[o.pkcs8ShroudedKeyBag]||[]),...(p.getBags({bagType:o.keyBag})[o.keyBag]||[])],cs=(p.getBags({bagType:o.certBag})[o.certBag]||[]).map(b=>b.cert).filter(Boolean),key=ks.map(b=>b.key).find(k=>k&&k.n);
 if(!key)throw new Error("Tidak ada kunci RSA di berkas ini. Kunci jenis lain belum didukung.");const cert=cs.find(c=>c.publicKey?.n&&c.publicKey.n.equals(key.n));if(!cert)throw new Error("Sertifikat yang cocok dengan kuncinya tidak ada di berkas ini.");
 const nama=c=>c.getField("CN")?.value||c.getField("O")?.value||"tanpa nama",utf=s=>{try{return decodeURIComponent(escape(s))}catch(e){return s}},v=cert.validity,kini=new Date;if(kini>v.notAfter)throw new Error("Sertifikat sudah kedaluwarsa pada "+v.notAfter.toLocaleDateString("id-ID")+".");if(kini<v.notBefore)throw new Error("Sertifikat baru berlaku mulai "+v.notBefore.toLocaleDateString("id-ID")+".");
 return{key,cert,rantai:cs.filter(c=>c!==cert),nama:utf(nama(cert.subject)),penerbit:utf(nama(cert.issuer)),sendiri:cert.isIssuer(cert),sampai:v.notAfter}};
// ---------- menggambar halaman ----------
const warna=s=>{const m=/rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[,/ ]+([\d.]+))?\)/.exec(s);return!m||m[4]==="0"?null:PDFLib.rgb(m[1]/255,m[2]/255,m[3]/255)};
const berat=w=>w>=750?800:w>=650?700:w>=550?600:400;
const lukis=async(hal,h,S)=>{const k=hal.getWidth()/h.offsetWidth,H=hal.getHeight(),B=h.getBoundingClientRect(),X=x=>(x-B.left)*k,Y=y=>H-(y-B.top)*k,tk=[];
 const tulis=async(t,x,atas,tinggi,cs)=>{const w=berat(+cs.fontWeight),f=kode[w],a=f.ascent,d=-f.descent,uk=parseFloat(cs.fontSize)*k,y=Y(atas+tinggi*a/(a+d));let s="";for(const c of t)s+=f.hasGlyphForCodePoint(c.codePointAt(0))?c:"?";hal.drawText(s,{x:X(x),y,size:uk,font:await S.huruf(w),color:warna(cs.color)||PDFLib.rgb(0,0,0)})};
 const jalan=async(el)=>{const cs=getComputedStyle(el);if(cs.display=="none"||cs.visibility=="hidden")return;const r=el.getBoundingClientRect();
  if(el!==h&&r.width&&r.height){const bg=warna(cs.backgroundColor),rd=parseFloat(cs.borderTopLeftRadius)*k||0,w=r.width*k,t=r.height*k,x=X(r.left),y=Y(r.top);
   if(bg){if(rd>.5)hal.drawSvgPath(`M${rd} 0H${w-rd}Q${w} 0 ${w} ${rd}V${t-rd}Q${w} ${t} ${w-rd} ${t}H${rd}Q0 ${t} 0 ${t-rd}V${rd}Q0 0 ${rd} 0Z`,{x,y,color:bg});else hal.drawRectangle({x,y:y-t,width:w,height:t,color:bg})}
   for(const[s,ax,ay,bx,by]of[["Top",x,y,x+w,y],["Bottom",x,y-t,x+w,y-t]]){const tb=parseFloat(cs[`border${s}Width`])*k,c=cs[`border${s}Style`]!="none"&&tb&&warna(cs[`border${s}Color`]);if(c){const g=s=="Top"?-tb/2:tb/2;hal.drawLine({start:{x:ax,y:ay+g},end:{x:bx,y:by+g},thickness:tb,color:c})}}}
  if(el.tagName=="IMG"){const g=await S.gambar(el);if(g&&r.width){let w=r.width*k,t=r.height*k,z=Math.min(w/g.width,t/g.height);const iw=g.width*z,it=g.height*z;hal.drawImage(g,{x:X(r.left),y:Y(r.top)-t/2-it/2,width:iw,height:it})}return}
  if(el.tagName=="A"&&el.href)for(const q of el.getClientRects()){S.tautan(hal,el.href,[X(q.left),Y(q.bottom),X(q.right),Y(q.top)]);if(el.querySelector("img"))continue;hal.drawLine({start:{x:X(q.left),y:Y(q.bottom)+1.6*k},end:{x:X(q.right),y:Y(q.bottom)+1.6*k},thickness:.5,color:warna(cs.color)})}
  if(el.tagName=="LI"){const f=parseFloat(cs.fontSize);hal.drawCircle({x:X(r.left)-f*.55*k,y:Y(r.top+parseFloat(cs.lineHeight)/2),size:f*.14*k,color:warna(cs.color)})}
  for(const n of el.childNodes){if(n.nodeType==1)await jalan(n);else if(n.nodeType==3&&n.data.trim()){const re=/\S+/g;let m;while(m=re.exec(n.data)){const g=document.createRange();g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);const q=[...g.getClientRects()].filter(q=>q.width);if(!q.length)continue;
     if(m[0]=="☐"){const f=parseFloat(cs.fontSize)*.8*k;hal.drawRectangle({x:X(q[0].left),y:Y(q[0].top+q[0].height/2)-f/2,width:f,height:f,borderColor:warna(cs.color),borderWidth:.7});continue}
     if(q.length==1){await tulis(m[0]+(/\s/.test(n.data[m.index+m[0].length]||"")?" ":""),q[0].left,q[0].top,q[0].height,cs);continue}
     // kata yang terpotong ke beberapa baris
     let i=m.index;const z=m.index+m[0].length;while(i<z){g.setStart(n,i);g.setEnd(n,i+1);const a=g.getBoundingClientRect();let j=i+1;while(j<z){g.setStart(n,j);g.setEnd(n,j+1);if(Math.abs(g.getBoundingClientRect().top-a.top)>2)break;j++}await tulis(n.data.slice(i,j),a.left,a.top,a.height,cs);i=j}}}}};
 await jalan(h)};
// ---------- tanda tangan ----------
const cari=(u,t,dari=0)=>{const b=[...t].map(c=>c.charCodeAt(0));o:for(let i=dari;i<=u.length-b.length;i++){for(let j=0;j<b.length;j++)if(u[i+j]!==b[j])continue o;return i}return-1};
const PJ=30000,BINTANG="**********";
const bubuhkan=(u,K)=>{const br=cari(u,"/ByteRange",0),ak=cari(u,"]",br),ct=cari(u,"<"+"0".repeat(64),0),ce=ct+PJ+2;if(br<0||ct<0||u[ce-1]!=62)throw new Error("Tempat tanda tangan tidak ditemukan");
 const s=`/ByteRange [0 ${ct} ${ce} ${u.length-ce}]`.padEnd(ak+1-br," ");if(s.length!=ak+1-br)throw new Error("ByteRange");for(let i=0;i<s.length;i++)u[br+i]=s.charCodeAt(i);
 const isi=new Uint8Array(u.length-(ce-ct));isi.set(u.subarray(0,ct));isi.set(u.subarray(ce),ct);const p=forge.pkcs7.createSignedData();p.content=forge.util.createBuffer(biner(isi));p.addCertificate(K.cert);for(const c of K.rantai)p.addCertificate(c);
 const o=forge.pki.oids;p.addSigner({key:K.key,certificate:K.cert,digestAlgorithm:o.sha256,authenticatedAttributes:[{type:o.contentType,value:o.data},{type:o.messageDigest},{type:o.signingTime,value:new Date}]});p.sign({detached:true});
 const h=forge.util.bytesToHex(forge.asn1.toDer(p.toAsn1()).getBytes());if(h.length>PJ)throw new Error("Sertifikat terlalu besar");for(let i=0;i<h.length;i++)u[ct+1+i]=h.charCodeAt(i);return u};
// halaman: elemen .hal, K: hasil buka() atau null, info: {judul, kabar}
const buat=async(halaman,K,info={})=>{await mulai();await Promise.all([400,600,700,800].map(w=>document.fonts.load(`${w} 12px "Plus Jakarta Sans"`)));
 const{PDFDocument,PDFName,PDFString,PDFHexString,PDFNumber}=PDFLib,d=await PDFDocument.create();d.registerFontkit(fontkit);d.setTitle(info.judul||"Laporan",{showInWindowTitleBar:true});d.setAuthor("Program Studi Sistem Informasi, Universitas Widyatama");d.setCreator("Dashboard Kaprodi SI");d.setProducer("Dashboard Kaprodi SI");d.setLanguage("id-ID");
 const hf={},gb={},S={huruf:async w=>hf[w]=hf[w]||await d.embedFont(F[w],{subset:true}),gambar:async el=>{const s=el.getAttribute("src");if(!gb[s]){const u=s.startsWith("data:")?Uint8Array.from(atob(s.split(",")[1]),c=>c.charCodeAt(0)):new Uint8Array(await(await fetch(s)).arrayBuffer());gb[s]=await(u[0]==0xff?d.embedJpg(u):d.embedPng(u))}return gb[s]},
  tautan:(p,url,r)=>{const a=d.context.register(d.context.obj({Type:"Annot",Subtype:"Link",Rect:r,Border:[0,0,0],A:{Type:"Action",S:"URI",URI:PDFString.of(url)}}));p.node.addAnnot(a)}};
 let n=0,akhir,kot;for(const h of halaman){const rebah=h.classList.contains("rebah"),p=d.addPage(rebah?[841.89,595.28]:[595.28,841.89]);await lukis(p,h,S);akhir=p;const t=h.querySelector(".tted");if(t){const q=t.getBoundingClientRect(),B=h.getBoundingClientRect(),k=p.getWidth()/h.offsetWidth;kot=[(q.left-B.left)*k,p.getHeight()-(q.bottom-B.top)*k,(q.right-B.left)*k,p.getHeight()-(q.top-B.top)*k]}if(++n%5==0){info.kabar?.(n,halaman.length);await new Promise(r=>setTimeout(r))}}
 if(!K)return d.save();
 const c=d.context,sg=c.register(c.obj({Type:"Sig",Filter:"Adobe.PPKLite",SubFilter:"adbe.pkcs7.detached",ByteRange:[PDFNumber.of(0),PDFName.of(BINTANG),PDFName.of(BINTANG),PDFName.of(BINTANG)],Contents:PDFHexString.of("0".repeat(PJ)),Name:PDFHexString.fromText(K.nama),Reason:PDFHexString.fromText(info.alasan||"Disahkan Ketua Program Studi Sistem Informasi"),Location:PDFHexString.fromText("Bandung"),M:PDFString.fromDate(new Date)}));
 const ap=c.register(c.stream("",{Type:"XObject",Subtype:"Form",BBox:[0,0,1,1]})),w=c.register(c.obj({Type:"Annot",Subtype:"Widget",FT:"Sig",Rect:kot||[0,0,0,0],V:sg,T:PDFString.of("TandaTanganKaprodi"),F:132,P:akhir.ref,AP:{N:ap}}));akhir.node.addAnnot(w);d.catalog.set(PDFName.of("AcroForm"),c.obj({SigFlags:3,Fields:[w]}));
 return bubuhkan(await d.save({useObjectStreams:false,updateFieldAppearances:false}),K)};
self.TTE={mulai,buka,buat,b64:u=>btoa(biner(u))};
}
