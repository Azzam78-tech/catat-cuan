{
const baca=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const siap=()=>{ex.dompet=ex.dompet||["Tunai","Bank","E-wallet"];ex.transfer=ex.transfer||[];ex.batas=ex.batas||{};ex.kat=ex.kat||{in:[],out:[]};ex.tagihan=ex.tagihan||[];
 for(const t of ["in","out"])for(const k of ex.kat[t])if(!KAT[t].includes(k)){KAT[t].push(k);$("saring").append(new Option(k));}};
const ribu=v=>Math.round(Number(String(v).replace(/\D/g,"")));
const isi=(s,a)=>{const v=s.value;s.replaceChildren(...a.map(x=>new Option(x)));if(a.includes(v))s.value=v;};
const simpan=()=>{simpanEx();render();};

$("kat").insertAdjacentHTML("afterend",'<select id="dompet" aria-label="Dompet"></select>');
$("ang").parentNode.parentNode.insertAdjacentHTML("beforeend",`
<h2>Anggaran per kategori</h2><div class="row"><select id="bKat" aria-label="Kategori"></select><input id="bJml" inputmode="numeric" placeholder="Batas (0 = hapus)"><button type="button" id="bOk">Simpan</button></div><div id="bList"></div>
<h2>Dompet</h2><ul id="saldoDompet"></ul><div class="row"><input id="dBaru" maxlength="20" placeholder="Dompet baru"><button type="button" id="dOk">Tambah dompet</button></div>
<div class="row"><select id="dari" aria-label="Dari dompet"></select><select id="ke" aria-label="Ke dompet"></select><input id="trJml" inputmode="numeric" placeholder="Jumlah"><button type="button" id="trOk">Transfer</button></div>
<h2>Kategori sendiri</h2><div class="row"><select id="kTipe" aria-label="Jenis"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select><input id="kNama" maxlength="20" placeholder="Nama kategori"><button type="button" id="kOk">Tambah</button></div><ul id="kList"></ul>
<h2>Tagihan</h2><div class="row"><input id="gNama" maxlength="30" placeholder="Nama tagihan"><input id="gTgl" type="number" min="1" max="31" placeholder="Tanggal"><input id="gJml" inputmode="numeric" placeholder="Jumlah"><button type="button" id="gOk">Tambah</button></div><ul id="gList"></ul>`);
$("cadang").parentNode.parentNode.insertAdjacentHTML("beforeend",'<h2>Kunci PIN</h2><div class="row"><input id="pin" type="password" inputmode="numeric" maxlength="8" placeholder="PIN 4–8 angka"><button type="button" id="pinOk">Pasang PIN</button><button type="button" id="pinHapus">Hapus PIN</button></div>');
$("rekap").parentNode.insertAdjacentHTML("beforeend",'<p><button type="button" id="pdf">Laporan bulanan (PDF)</button></p>');
document.querySelector("header").insertAdjacentHTML("afterend",'<div id="ingat" class="kotak" role="status" hidden></div>');
$("saldo").insertAdjacentHTML("afterend",'<button type="button" id="mata"></button>');
document.body.insertAdjacentHTML("beforeend",'<div id="cetak"></div><div id="kunci" hidden><b>Masukkan PIN</b><input id="buka" type="password" inputmode="numeric" maxlength="8" aria-label="PIN"><span id="salah" role="status"></span></div>');
document.head.insertAdjacentHTML("beforeend",`<style>#mata{width:2.75rem;height:2.75rem;padding:.5rem;vertical-align:middle;background:none;border:0;color:#fff}#mata svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}.saldo b{display:inline-block;margin-right:.4rem;vertical-align:middle;max-width:calc(100% - 3.5rem)}
.sembunyi .saldo b,.sembunyi .saldo strong,.sembunyi #saldoDompet strong{font-size:0}.sembunyi .saldo b::after,.sembunyi .saldo strong::after,.sembunyi #saldoDompet strong::after{content:"Rp ******";font-size:15px}.sembunyi .saldo b::after{font-size:2.3rem}
.kotak .row{margin-bottom:.5rem}#ingat{margin:.8rem 0 0;border:1.5px solid var(--out)}
#kunci{position:fixed;inset:0;z-index:20;background:var(--bg);display:flex;flex-direction:column;gap:.8rem;align-items:center;justify-content:center}#kunci input{max-width:14rem;text-align:center}
#cetak{display:none}@media print{body>*{display:none!important}body{background:#fff;color:#000}body>#cetak{display:block!important}td{border-bottom:1px solid #ccc;padding:4px 8px}}</style>`);

const mata=()=>{const on=document.body.classList.contains("sembunyi");
 $("mata").innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'+(on?"":'<path d="M4 4l16 16"/>')+'</svg>';
 $("mata").setAttribute("aria-label",on?"Tampilkan saldo":"Sembunyikan saldo");};
document.body.classList.toggle("sembunyi",baca("saldora-sembunyi")==="1");mata();
$("mata").onclick=()=>{const on=document.body.classList.toggle("sembunyi");try{localStorage.setItem("saldora-sembunyi",on?"1":"0")}catch(e){}mata();};

const sidik=async v=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("saldora"+v)))].join(".");
if(baca("saldora-pin")){$("kunci").hidden=false;$("buka").focus();}
$("buka").oninput=async e=>{const v=e.target.value;if(v.length<4)return;
 if(await sidik(v)===baca("saldora-pin")){$("kunci").hidden=true;e.target.value="";$("salah").textContent="";}else $("salah").textContent="PIN belum cocok.";};
$("pinOk").onclick=async()=>{const v=$("pin").value;if(!/^\d{4,8}$/.test(v)){$("info").textContent="PIN harus 4–8 angka.";return;}
 try{localStorage.setItem("saldora-pin",await sidik(v));$("pin").value="";$("info").textContent="PIN terpasang.";}catch(e){$("info").textContent="PIN gagal disimpan.";}};
$("pinHapus").onclick=async()=>{if(await sidik($("pin").value)!==baca("saldora-pin")){$("info").textContent="Ketik PIN lama untuk menghapusnya.";return;}
 localStorage.removeItem("saldora-pin");$("pin").value="";$("info").textContent="PIN dihapus.";};

$("bOk").onclick=()=>{const n=ribu($("bJml").value);if(n)ex.batas[$("bKat").value]=n;else delete ex.batas[$("bKat").value];$("bJml").value="";simpan();};
$("dOk").onclick=()=>{const n=$("dBaru").value.trim();if(n&&!ex.dompet.includes(n))ex.dompet.push(n);$("dBaru").value="";simpan();};
$("trOk").onclick=()=>{const jml=ribu($("trJml").value),dari=$("dari").value,ke=$("ke").value;
 if(!jml||dari===ke){$("status").textContent="";alert("Pilih dua dompet berbeda dan isi jumlahnya.");return;}
 ex.transfer.push({dari,ke,jml,tgl:today});$("trJml").value="";simpan();};
$("kOk").onclick=()=>{const t=$("kTipe").value,n=$("kNama").value.trim();if(n&&!KAT[t].includes(n))ex.kat[t].push(n);$("kNama").value="";siap();setTipe(tipe);simpan();};
$("gOk").onclick=()=>{const nama=$("gNama").value.trim(),tgl=Number($("gTgl").value),jml=ribu($("gJml").value);
 if(!nama||!(tgl>=1&&tgl<=31)){alert("Isi nama dan tanggal 1–31.");return;}
 ex.tagihan.push({nama,tgl,jml,lunas:""});$("gNama").value=$("gTgl").value=$("gJml").value="";simpan();};

const sebelum=render;
render=()=>{siap();sebelum();
 isi($("dompet"),ex.dompet);isi($("dari"),ex.dompet);isi($("ke"),ex.dompet);isi($("bKat"),KAT.out);
 $("saldoDompet").replaceChildren(...ex.dompet.map(d=>{
  let s=data.filter(x=>(x.d||"Tunai")===d).reduce((a,x)=>a+(x.tipe==="in"?x.jml:-x.jml),0);
  for(const t of ex.transfer){if(t.ke===d)s+=t.jml;if(t.dari===d)s-=t.jml;}
  const li=el("li","");li.append(el("div",d),el("strong",rp(s)));return li;}));
 $("bList").replaceChildren(...Object.entries(ex.batas).map(([k,n])=>{
  const pakai=data.filter(x=>x.tipe==="out"&&x.kat===k&&x.tgl.startsWith($("bulan").value)).reduce((a,x)=>a+x.jml,0);
  const w=el("div",""),p=el("progress","");p.max=n;p.value=Math.min(pakai,n);w.append(el("span",k+": "+rp(pakai)+" dari "+rp(n)+(pakai>n?" (lewat)":""),pakai>n?"out":""),p);return w;}));
 $("kList").replaceChildren(...["out","in"].flatMap(t=>ex.kat[t].map(k=>{const li=el("li","");
  li.append(el("div",k+(t==="in"?" (pemasukan)":" (pengeluaran)")),tombol("Hapus",()=>{ex.kat[t]=ex.kat[t].filter(a=>a!==k);KAT[t].splice(KAT[t].indexOf(k),1);[...$("saring").options].find(o=>o.value===k)?.remove();delete ex.batas[k];setTipe(tipe);simpan();}));return li;})));
 const bln=today.slice(0,7),[y,m]=bln.split("-").map(Number),akhir=new Date(y,m,0).getDate(),hari=Number(today.slice(8));
 const nx=new Date(y,m,1),bln2=nx.getFullYear()+"-"+String(nx.getMonth()+1).padStart(2,"0"),akhir2=new Date(nx.getFullYear(),nx.getMonth()+1,0).getDate();
 const jatuh=g=>{const depan=g.lunas>=bln,sisa=depan?akhir-hari+Math.min(g.tgl,akhir2):Math.min(g.tgl,akhir)-hari;return{g,periode:depan?bln2:bln,sisa,sudah:g.lunas>=bln2||(depan&&sisa>3)}};
 const daftar=ex.tagihan.map(jatuh);
 $("gList").replaceChildren(...daftar.map(({g,periode,sudah})=>{const li=el("li","");
  li.append(el("div",g.nama+" "+(g.jml?rp(g.jml):"")+", tanggal "+g.tgl),tombol(sudah?"Lunas ✓":"Tandai lunas",()=>{
   if(sudah){data=data.filter(x=>x.id!==g.trx);g.lunas=g.sebelum||"";g.trx="";}
   else{g.sebelum=g.lunas;g.lunas=periode;g.trx="";if(g.jml){g.trx="tag-"+Date.now();data.push({id:g.trx,tipe:"out",jml:g.jml,kat:"Tagihan",ket:g.nama,tgl:today,d:ex.dompet[0]});}}
   lokal();simpan();}),tombol("Hapus",()=>{ex.tagihan=ex.tagihan.filter(a=>a!==g);simpan();}));return li;}));
 const dekat=daftar.filter(t=>!t.sudah&&t.sisa<=3);
 $("ingat").hidden=!dekat.length;
 $("ingat").textContent="Tagihan: "+dekat.map(({g,sisa:n})=>g.nama+(n<0?" (terlambat)":n?" ("+n+" hari lagi)":" (hari ini)")).join(", ");
};
$("bulan").onchange=render;

$("list").addEventListener("click",()=>{const x=data.find(y=>y.id===editId);if(x)$("dompet").value=x.d||"Tunai";});
const lama=$("f").onsubmit;
$("f").onsubmit=async e=>{e.preventDefault();const d=$("dompet").value,id=editId,ada=new Set(data.map(x=>x.id)),asal=data;await lama(e);
 if(data===asal&&data.length===ada.size)return;
 for(const x of data)if(x.id===id||!ada.has(x.id))x.d=d;
 for(const q of ex.rutin)if(!ada.has(q.id)&&data.some(x=>x.id===q.id))q.d=d;
 lokal();simpan();};

$("pdf").onclick=()=>{const b=$("bulan").value,a=data.filter(x=>x.tgl.startsWith(b)).sort((p,q)=>p.tgl.localeCompare(q.tgl));
 const jumlah=t=>a.filter(x=>x.tipe===t).reduce((s,x)=>s+x.jml,0),tb=el("table","");
 for(const x of a){const tr=el("tr","");for(const v of [x.tgl,x.kat,x.ket,x.d||"Tunai",(x.tipe==="in"?"+":"-")+rp(x.jml)])tr.append(el("td",v));tb.append(tr);}
 $("cetak").replaceChildren(el("h1","Saldora – laporan "+b),el("p","Masuk "+rp(jumlah("in"))+" · Keluar "+rp(jumlah("out"))+" · Selisih "+rp(jumlah("in")-jumlah("out"))),tb);print();};
render();
}
