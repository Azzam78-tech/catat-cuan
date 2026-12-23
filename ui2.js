{
const baca=k=>{try{return localStorage.getItem(k)}catch(e){return null}},tulis=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const IKON={Makan:"🍜",Transportasi:"🚌",Belanja:"🛍️",Tagihan:"🧾",Hiburan:"🎬",Kesehatan:"💊",Gaji:"💼",Usaha:"🏪",Bonus:"✨",Hadiah:"🎁",Lainnya:"📦"};
const simpan=()=>{simpanEx();render();};
document.head.insertAdjacentHTML("beforeend",`<style>.saldo{background:var(--kartu,#0d0d0d)}
#list li[data-kat] div::before{content:attr(data-ikon) " "}#list li div span,#list li div br{display:none}
#list li[data-grup]{flex-wrap:wrap}#list li[data-grup]::before{content:attr(data-grup);flex-basis:100%;font-size:.8rem;font-weight:800;color:var(--mute)}
.lembar{position:fixed;z-index:12;left:0;right:0;bottom:0;max-width:34rem;margin:auto;max-height:90vh;overflow:auto;border:1px solid var(--line);transform:translateY(110%);visibility:hidden;transition:.2s}.lembar.buka{transform:none;visibility:visible}
nav{align-items:center}nav #tambah{flex:none;width:3.5rem;height:3.5rem;padding:0;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--on)}#tambah svg{width:1.8rem;height:1.8rem;stroke:currentColor;stroke-width:2.5;stroke-linecap:round}
details{border-bottom:1px solid var(--line);padding:.7rem 0}summary{font-weight:800;cursor:pointer;margin-bottom:.4rem}
.cip{display:flex;gap:.4rem;flex-wrap:wrap}.cip button{width:auto;padding:.3rem .7rem;font-size:.8rem}
#roti{position:fixed;z-index:15;left:1rem;right:1rem;bottom:9rem;max-width:28rem;margin:auto}</style>`);

const lembar=$("f").parentNode;lembar.classList.add("lembar");
const buka=v=>lembar.classList.toggle("buka",v);
$("f").insertAdjacentHTML("afterbegin",'<button type="button" id="tutup">Tutup ✕</button>');
document.body.insertAdjacentHTML("beforeend",'<div id="roti" class="kotak" role="status" hidden></div>');
{const nav=document.querySelector("nav"),b=el("button","");b.type="button";b.id="tambah";b.setAttribute("aria-label","Tambah transaksi");
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>';nav.insertBefore(b,nav.children[2]);
 b.onclick=()=>{nav.children[0].click();buka(true);};}$("tutup").onclick=()=>{selesaiEdit();buka(false);};
$("batal").addEventListener("click",()=>buka(false));
$("list").addEventListener("click",()=>{if(editId)buka(true);});
let jeda;const roti=(t,aksi)=>{const r=$("roti");r.replaceChildren(el("span",t));if(aksi)r.append(tombol("Urungkan",()=>{aksi();r.hidden=true;}));r.hidden=false;clearTimeout(jeda);jeda=setTimeout(()=>r.hidden=true,6000);};
const kirim2=$("f").onsubmit;
$("f").onsubmit=async e=>{e.preventDefault();const asal=data,n=data.length;await kirim2(e);if(data!==asal||data.length!==n){buka(false);roti("Transaksi tersimpan.");}};
const hapusAsli=hapus;
hapus=async id=>{const x=data.find(y=>y.id===id);await hapusAsli(id);roti("Transaksi dihapus.",()=>{data.push(x);lokal();render();});};

$("jml").insertAdjacentHTML("afterend",'<div class="cip" id="cepat"></div><div class="cip" id="fav"></div>');
for(const n of [10000,25000,50000,100000]){const b=tombol(n/1000+"rb",()=>$("jml").value=n.toLocaleString("id-ID"));$("cepat").append(b);}
$("cepat").append(tombol("☆ Jadikan favorit",()=>{const jml=Number($("jml").value.replace(/\D/g,""));if(!jml){$("status").textContent="Isi jumlah dulu.";return;}
 ex.favorit.push({tipe,jml,kat:$("kat").value,d:$("dompet").value,ket:$("ket").value.trim()});simpan();}));

$("ang").parentNode.parentNode.insertAdjacentHTML("beforeend",'<h2>Utang & piutang</h2><div class="row"><select id="uJenis" aria-label="Jenis"><option value="utang">Aku berutang</option><option value="piutang">Orang berutang</option></select><input id="uNama" maxlength="30" placeholder="Siapa"><input id="uJml" type="number" min="1" placeholder="Jumlah (Rp)"><button type="button" id="uOk">Catat</button></div><ul id="uList"></ul>');
$("uOk").onclick=()=>{const nama=$("uNama").value.trim(),jml=Math.round(Number($("uJml").value));if(!nama||!(jml>0))return roti("Isi nama dan jumlahnya.");
 ex.utang.push({jenis:$("uJenis").value,nama,jml,lunas:false});$("uNama").value=$("uJml").value="";simpan();};
{const k=$("ang").parentNode.parentNode;let d;for(const n of [...k.children]){if(n.tagName==="H2"){d=el("details","");d.open=!k.querySelector("details");d.append(el("summary",n.textContent));k.append(d);n.remove();}else d.append(n);}}

$("cadang").parentNode.parentNode.insertAdjacentHTML("beforeend",'<h2>Warna kartu</h2><div class="cip" id="warna"></div>');
const pakai=w=>{document.documentElement.style.setProperty("--kartu",w);tulis("saldora-warna",w);};
for(const [n,w] of [["Hitam","#0d0d0d"],["Hijau tua","#0f3d2e"],["Biru dongker","#142247"],["Marun","#4a1520"]])$("warna").append(tombol(n,()=>pakai(w)));
pakai(baca("saldora-warna")||"#0d0d0d");

const kelompok=()=>{let lalu="";const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),kemarin=iso(new Date(Date.now()-864e5));
 for(const li of $("list").children){const s=li.querySelector("div span");if(!s)continue;
  const t=s.textContent.split("/").reverse().join("-"),kat=li.firstChild.textContent.split(" – ")[0].replace(/\d\d\/\d\d\/\d{4}$/,"");
  li.dataset.kat=kat;li.dataset.ikon=IKON[kat]||"🏷️";delete li.dataset.grup;
  if(li.style.display==="none"||t===lalu)continue;lalu=t;
  const net=data.filter(x=>x.tgl===t).reduce((a,x)=>a+(x.tipe==="in"?x.jml:-x.jml),0);
  li.dataset.grup=(t===today?"Hari ini":t===kemarin?"Kemarin":s.textContent)+" · "+rp(net);}};
$("cari").addEventListener("input",kelompok);$("saring").addEventListener("change",kelompok);

const sebelum2=render;
render=()=>{ex.favorit=ex.favorit||[];ex.utang=ex.utang||[];sebelum2();kelompok();
 $("fav").replaceChildren(...ex.favorit.flatMap(f=>[tombol((IKON[f.kat]||"🏷️")+" "+(f.ket||f.kat)+" "+rp(f.jml),()=>{setTipe(f.tipe);$("kat").value=f.kat;$("dompet").value=f.d;$("jml").value=f.jml.toLocaleString("id-ID");$("ket").value=f.ket;}),tombol("✕",()=>{ex.favorit=ex.favorit.filter(a=>a!==f);simpan();})]));
 $("uList").replaceChildren(...ex.utang.map(u=>{const li=el("li","");li.append(el("div",(u.jenis==="utang"?"Utang ke ":"Piutang dari ")+u.nama+" "+rp(u.jml)),tombol(u.lunas?"Lunas ✓":"Tandai lunas",()=>{u.lunas=!u.lunas;simpan();}),tombol("Hapus",()=>{ex.utang=ex.utang.filter(a=>a!==u);simpan();roti("Catatan dihapus.",()=>{ex.utang.push(u);simpan();});}));return li;}));
};
$("bulan").onchange=render;render();

$("cadang").addEventListener("click",()=>{tulis("saldora-cadang",Date.now());$("ingatCadang")?.remove();});
if(data.length>=5&&Date.now()-Number(baca("saldora-cadang")||0)>7*864e5){
 const k=el("div","Sudah lebih dari 7 hari belum mencadangkan data. ","kotak");k.id="ingatCadang";k.append(tombol("Unduh cadangan",()=>$("cadang").click()));
 document.querySelector("header").after(k);}
}
