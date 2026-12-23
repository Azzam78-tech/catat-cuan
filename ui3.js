{
const IK={Makan:"🍜",Transportasi:"🚌",Belanja:"🛍️",Tagihan:"🧾",Hiburan:"🎬",Kesehatan:"💊",Gaji:"💼",Usaha:"🏪",Bonus:"✨",Hadiah:"🎁",Lainnya:"📦"};
document.head.insertAdjacentHTML("beforeend",`<style>.nomor,#bulan,#kat{display:none!important}
.saldo{min-height:0}.saldo .row>span::before{content:"↑ ";color:#4fdca5;font-size:1.2rem;font-weight:800}.saldo .row>span+span::before{content:"↓ ";color:#ff7d9c}
.bln{display:flex;align-items:center;gap:.2rem}.bln button{width:2.5rem}.bln b{min-width:7.5rem;text-align:center;font-size:.9rem}
nav button{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:.75rem}nav button svg{width:1.3rem;height:1.3rem;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#ikonKat{display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem}#ikonKat button{padding:.4rem .1rem;font-size:.7rem;overflow-wrap:anywhere}#ikonKat span{display:block;font-size:1.3rem}
#opsi>*{margin-bottom:.6rem}.donat{width:10rem;height:10rem;border-radius:50%;margin:auto;-webkit-mask:radial-gradient(circle,#0000 45%,#000 46%);mask:radial-gradient(circle,#0000 45%,#000 46%)}</style>`);

$("bulan").insertAdjacentHTML("afterend",'<div class="bln"><button type="button" id="mundur" aria-label="Bulan sebelumnya">‹</button><b id="namaBln"></b><button type="button" id="maju" aria-label="Bulan berikutnya">›</button></div>');
const geser=n=>{const[y,m]=$("bulan").value.split("-").map(Number),d=new Date(y,m-1+n,1);$("bulan").value=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");$("bulan").onchange();};
$("mundur").onclick=()=>geser(-1);$("maju").onclick=()=>geser(1);

const GBR={Catat:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4",Laporan:"M5 20v-8M12 20V4M19 20v-5",Rencana:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",Data:"M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0"};
for(const b of document.querySelector("nav").children)if(GBR[b.textContent])b.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+GBR[b.textContent]+'"/></svg>');

$("kat").insertAdjacentHTML("afterend",'<div id="ikonKat" role="group" aria-label="Kategori"></div>');
$("kat").parentNode.after($("ikonKat"));
$("simpan").insertAdjacentHTML("beforebegin",'<details id="opsi"><summary>Opsi lainnya</summary></details>');
$("opsi").append($("tgl"),$("ket"),$("ulang").parentNode,$("cepat").lastElementChild,$("fav"));
const ikon=()=>$("ikonKat").replaceChildren(...KAT[tipe].map(k=>{const b=tombol("",()=>$("kat").value=k);b.append(el("span",IK[k]||"🏷️"),k);b.setAttribute("aria-pressed",$("kat").value===k);return b;}));
document.addEventListener("click",e=>{if(editId&&e.target.closest("#list"))$("opsi").open=true;ikon();});

const kotakData=$("cadang").parentNode.parentNode,lap=$("rekap").parentNode;
kotakData.insertAdjacentHTML("beforeend",'<h2>Impor CSV</h2><p class="mute">Kolom: Tanggal;Jenis;Kategori;Keterangan;Jumlah</p><button type="button" id="imp">Pilih file CSV</button><input type="file" id="fcsv" accept=".csv" hidden>');
lap.insertAdjacentHTML("afterbegin",'<h2>Komposisi pengeluaran</h2><div id="donat"></div>');
lap.insertAdjacentHTML("beforeend",'<h2>Rentang tanggal</h2><div class="row"><input type="date" id="r1" aria-label="Dari tanggal"><input type="date" id="r2" aria-label="Sampai tanggal"></div><div id="rHasil"></div>');

const urai=t=>{const p=t.split("\n")[0].includes(";")?";":",",hasil=[];let baris=[],s="",q=false;
 for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c!=='"')s+=c;else if(t[i+1]==='"'){s+='"';i++}else q=false}
  else if(c==='"')q=true;else if(c===p){baris.push(s);s=""}else if(c==="\n"){baris.push(s);hasil.push(baris);baris=[];s=""}else if(c!=="\r")s+=c}
 if(s||baris.length){baris.push(s);hasil.push(baris)}return hasil;};
$("imp").onclick=()=>$("fcsv").click();
$("fcsv").onchange=async e=>{try{const rows=urai((await e.target.files[0].text()).replace(/^\ufeff/,"")).slice(1),sisa={};
  const kunci=x=>[x.tgl,x.tipe,x.jml,x.kat,x.ket].join("|");for(const x of data)sisa[kunci(x)]=(sisa[kunci(x)]||0)+1;
  let n=0,lewat=0;rows.forEach((r,i)=>{const[t="",j="",k="",c="",u=""]=r.map(v=>v.trim().replace(/^'(?=[=+\-@])/,""));
   const dm=t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/),tgl=dm?dm[3]+"-"+dm[2].padStart(2,"0")+"-"+dm[1].padStart(2,"0"):t,jenis=j.toLowerCase(),jml=Number(u.replace(/^Rp\s*/i,"").replace(/\./g,"").replace(",","."));
   if(!/^\d{4}-\d\d-\d\d$/.test(tgl)||!["pemasukan","pengeluaran"].includes(jenis)||!(jml>0)){lewat++;return;}
   const x={id:"csv-"+Date.now()+"-"+i,tgl,tipe:jenis==="pemasukan"?"in":"out",jml:Math.round(jml),kat:k||"Lainnya",ket:c};
   if(sisa[kunci(x)]>0){sisa[kunci(x)]--;lewat++;return;}data.push(x);n++;});
  if(!lokal())throw 0;render();$("info").textContent=n+" transaksi diimpor, "+lewat+" baris dilewati.";}
 catch(err){$("info").textContent="CSV tidak bisa diimpor.";}e.target.value="";};

const perKat=a=>{const p={};a.filter(x=>x.tipe==="out").forEach(x=>p[x.kat]=(p[x.kat]||0)+x.jml);return Object.entries(p).sort((a,b)=>b[1]-a[1]);};
const rentang=()=>{const a=$("r1").value,b=$("r2").value;$("rHasil").replaceChildren();if(!a||!b)return;
 const d=data.filter(x=>x.tgl>=a&&x.tgl<=b),j=t=>d.filter(x=>x.tipe===t).reduce((s,x)=>s+x.jml,0);
 $("rHasil").append(el("p",d.length+" transaksi. Masuk "+rp(j("in"))+", keluar "+rp(j("out"))+"."),...perKat(d).map(([k,v])=>el("div",k+": "+rp(v),"mute")));};
$("r1").onchange=$("r2").onchange=rentang;

const sebelum=render;
render=()=>{sebelum();ikon();rentang();
 const[y,m]=$("bulan").value.split("-").map(Number);$("namaBln").textContent=new Date(y,m-1,1).toLocaleDateString("id-ID",{month:"short",year:"numeric"});
 const p=perKat(data.filter(x=>x.tgl.startsWith($("bulan").value))),tot=p.reduce((a,x)=>a+x[1],0),W=["#2563eb","#f59e0b","#10b981","#ef4444","#8b5cf6","#06b6d4","#ec4899","#84cc16"];
 if(!tot)return $("donat").replaceChildren(el("p","Belum ada pengeluaran bulan ini.","mute"));
 let awal=0;const irisan=p.map(([k,v],i)=>{const s=W[i%8]+" "+awal+"% ";awal+=v/tot*100;return s+awal+"%";});
 const o=el("div","","donat");o.style.background="conic-gradient("+irisan.join(",")+")";o.setAttribute("aria-hidden","true");
 $("donat").replaceChildren(o,...p.map(([k,v],i)=>{const d=el("div",""),t=el("b","● ");t.style.color=W[i%8];d.append(t,k+" "+Math.round(v/tot*100)+"%");return d;}));};
$("bulan").onchange=render;render();
}
