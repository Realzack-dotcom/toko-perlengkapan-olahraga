const KEY_PRODUCTS='sportzone_products_v1',KEY_SALES='sportzone_sales_v1';
const seedProducts=[
{id:1,name:'Bola Futsal Pro',category:'Sepak Bola',price:185000,stock:18,emoji:'⚽',image:'soccer-ball.jpg'},
{id:2,name:'Sepatu Running Aero',category:'Lari',price:425000,stock:12,emoji:'👟',image:'running-shoes.jpg'},
{id:3,name:'Raket Badminton X7',category:'Badminton',price:275000,stock:4,emoji:'🏸',image:'badminton-racket.jpg'},
{id:4,name:'Bola Basket Street',category:'Basket',price:210000,stock:9,emoji:'🏀',image:'basketball.jpg'},
{id:5,name:'Dumbbell 5 KG',category:'Fitness',price:160000,stock:3,emoji:'🏋️',image:'dumbbell.jpg'},
{id:6,name:'Botol Sport 1L',category:'Aksesoris',price:65000,stock:25,emoji:'🧴',image:'dumbbell.jpg'}
];
function getProducts(){let d=localStorage.getItem(KEY_PRODUCTS);if(!d){localStorage.setItem(KEY_PRODUCTS,JSON.stringify(seedProducts));return [...seedProducts]}return JSON.parse(d)}
function saveProducts(p){localStorage.setItem(KEY_PRODUCTS,JSON.stringify(p))}
function getSales(){return JSON.parse(localStorage.getItem(KEY_SALES)||'[]')}
function saveSales(s){localStorage.setItem(KEY_SALES,JSON.stringify(s))}
function rupiah(n){return new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(n)||0)}

function productImage(x) {
  return x.image || 'soccer-ball.jpg';
}

function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function toast(msg){const el=document.getElementById('toast');if(!el)return;el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600)}
function renderDashboard(){
 const p=getProducts(),s=getSales();$('#totalProducts').text(p.length);$('#totalStock').text(p.reduce((a,x)=>a+Number(x.stock),0));$('#totalTransactions').text(s.length);$('#totalSales').text(rupiah(s.reduce((a,x)=>a+x.total,0)));
 $('#latestProducts').html(p.slice(-5).reverse().map(x=>`<tr><td><div class="product-cell"><img class="table-product-photo" src="${productImage(x)}" alt="">${escapeHTML(x.name)}</div></td><td>${escapeHTML(x.category)}</td><td>${rupiah(x.price)}</td><td><b class="stock ${x.stock<=5?'low':'good'}">${x.stock}</b></td></tr>`).join(''));
}
function initProducts(){
 const modal=$('#productModal');
 function open(edit){$('#productForm')[0].reset();$('#editId').val('');$('#modalTitle').text(edit?'Edit Produk':'Tambah Produk');if(edit){$('#editId').val(edit.id);$('#pName').val(edit.name);$('#pCategory').val(edit.category);$('#pPrice').val(edit.price);$('#pStock').val(edit.stock)}modal.addClass('show')}
 function render(){const p=getProducts(),q=$('#searchProduct').val().toLowerCase(),cat=$('#categoryFilter').val();const filtered=p.filter(x=>x.name.toLowerCase().includes(q)&&(!cat||x.category===cat));
 $('#productCards').html(filtered.map(x=>`<article class="product-card"><div class="product-photo"><img src="${productImage(x)}" alt="${escapeHTML(x.name)}"><span class="photo-badge">${x.stock<=5?'Stok terbatas':'Pilihan toko'}</span></div><div class="product-info"><span class="product-category">${escapeHTML(x.category)}</span><h3>${escapeHTML(x.name)}</h3><div class="product-card-bottom"><strong>${rupiah(x.price)}</strong><span class="card-stock ${x.stock<=5?'low':''}">${x.stock} unit</span></div><div class="product-card-actions"><button class="action-btn edit" data-id="${x.id}">Edit produk</button><button class="action-btn delete" data-id="${x.id}">Hapus</button></div></div></article>`).join(''));
 $('#productRows').html(filtered.map(x=>`<tr><td><div class="product-cell"><img class="table-product-photo" src="${productImage(x)}" alt="">${escapeHTML(x.name)}</div></td><td>${escapeHTML(x.category)}</td><td>${rupiah(x.price)}</td><td><b class="stock ${x.stock<=5?'low':'good'}">${x.stock}</b></td><td><span class="pill" style="${x.stock<=5?'background:#fff3e6;color:#d8892c':''}">${x.stock<=5?'Stok menipis':'Tersedia'}</span></td><td><button class="action-btn edit" data-id="${x.id}">Edit</button><button class="action-btn delete" data-id="${x.id}">Hapus</button></td></tr>`).join(''));$('#emptyProducts').prop('hidden',filtered.length>0);$('#productCount').text(p.length);$('#lowStock').text(p.filter(x=>x.stock<=5).length);$('#inventoryValue').text(rupiah(p.reduce((a,x)=>a+x.price*x.stock,0)))}
 $('#openProduct').on('click',()=>open());$('#closeProduct,#cancelProduct').on('click',()=>modal.removeClass('show'));modal.on('click',e=>{if(e.target===modal[0])modal.removeClass('show')});
 $('#productForm').on('submit',function(e){e.preventDefault();const p=getProducts(),id=$('#editId').val(),item={id:id?Number(id):Date.now(),name:$('#pName').val().trim(),category:$('#pCategory').val(),price:Number($('#pPrice').val()),stock:Number($('#pStock').val()),emoji:({ 'Sepak Bola':'⚽','Basket':'🏀','Badminton':'🏸','Fitness':'🏋️','Lari':'👟','Aksesoris':'🎽'})[$('#pCategory').val()],image:({'Sepak Bola':'soccer-ball.jpg','Basket':'basketball.jpg','Badminton':'badminton-racket.jpg','Fitness':'dumbbell.jpg','Lari':'running-shoes.jpg','Aksesoris':'badminton-racket.jpg'})[$('#pCategory').val()]};if(!item.name||item.price<=0||item.stock<0){toast('Periksa kembali data produk.');return}if(id){saveProducts(p.map(x=>x.id===Number(id)?item:x));toast('Produk berhasil diperbarui.')}else{p.push(item);saveProducts(p);toast('Produk berhasil ditambahkan.')}modal.removeClass('show');render()});
 // Event delegation: tombol edit dan hapus tetap berfungsi setelah tabel dirender ulang.
 $('#productRows').on('click','.edit',function(){const item=getProducts().find(x=>x.id===Number($(this).data('id')));if(item)open(item)});
 $('#productRows').on('click','.delete',function(){const id=Number($(this).data('id'));if(confirm('Hapus produk ini?')){saveProducts(getProducts().filter(x=>x.id!==id));render();toast('Produk berhasil dihapus.')}});
 // Fitur pencarian menggunakan jQuery keyup.
 $('#searchProduct').on('keyup',render);$('#categoryFilter').on('change',render);render();
}
function initTransactions(){
 function refresh(){const p=getProducts(),s=getSales();$('#saleProduct').html('<option value="">Pilih produk</option>'+p.map(x=>`<option value="${x.id}">${escapeHTML(x.name)} — ${rupiah(x.price)} (stok ${x.stock})</option>`).join(''));const total=s.reduce((a,x)=>a+x.total,0),units=s.reduce((a,x)=>a+x.qty,0);$('#reportSales').text(rupiah(total));$('#reportCount').text(s.length);$('#reportUnits').text(units);$('#historyCount').text(s.length+' transaksi');$('#transactionRows').html(s.slice().reverse().map(x=>`<tr><td><b>${x.code}</b></td><td>${escapeHTML(x.date)}</td><td>${escapeHTML(x.customer)}</td><td>${escapeHTML(x.product)}</td><td>${x.qty}</td><td><b>${rupiah(x.total)}</b></td><td>${escapeHTML(x.payment)}</td></tr>`).join(''));$('#emptyTransactions').prop('hidden',s.length>0);updateTotal()}
 function updateTotal(){const p=getProducts().find(x=>x.id===Number($('#saleProduct').val())),qty=Number($('#saleQty').val())||0;$('#saleTotal').text(p?rupiah(p.price*qty):rupiah(0));if(p){$('#saleQty').attr('max',p.stock);if(qty>p.stock)$('#saleQty').val(p.stock)}}
 $('#saleProduct,#saleQty').on('change input',updateTotal);
 $('#saleForm').on('submit',function(e){e.preventDefault();const products=getProducts(),id=Number($('#saleProduct').val()),p=products.find(x=>x.id===id),qty=Number($('#saleQty').val());if(!p){toast('Pilih produk terlebih dahulu.');return}if(qty<1||qty>p.stock){toast('Jumlah melebihi stok yang tersedia.');return}const sale={code:'SZ-'+Date.now().toString().slice(-7),date:new Date().toLocaleString('id-ID'),customer:$('#customer').val().trim(),product:p.name,qty,total:p.price*qty,payment:$('#payment').val()};p.stock-=qty;saveProducts(products);const sales=getSales();sales.push(sale);saveSales(sales);this.reset();$('#saleQty').val(1);refresh();toast('Transaksi berhasil disimpan!')});
 $('#exportCsv').on('click',function(){const s=getSales();if(!s.length){toast('Belum ada data untuk diunduh.');return}const rows=[['ID Transaksi','Tanggal','Pelanggan','Produk','Jumlah','Total','Pembayaran'],...s.map(x=>[x.code,x.date,x.customer,x.product,x.qty,x.total,x.payment])];const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='laporan-penjualan-sportzone.csv';a.click();URL.revokeObjectURL(url);toast('Laporan CSV berhasil diunduh.')});
 refresh();
}
