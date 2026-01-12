(function(){
  if(window.__BACKLINK_ASYNC_LOADED__) return;
  window.__BACKLINK_ASYNC_LOADED__ = true;

  const CONFIG = {
    targetSelector: '#backlink-shell',
    maxLinks: 30,
    randomize: true
  };

  const links = [
        { name: "KRATONBET", url:"https://www.eagleforumca.us/orange-county"},
        { name: "BASTIAN89", url:"https://kulturadelsubsuelo.com/EDGE.html"},
        { name: "MADARA77", url:"https://www.digimanindia.com/server-support.html"},
        { name: "ARJUNA189", url:"https://www.cnbosh.com/m.fi-sub/index/"},
        { name: "KARI4D", url:"https://www.digimanindia.com/online-games-support.html"},
        { name: "ARTA189", url:"https://www.digimanindia.com/laptop-support-center.html"},
        { name: "MISTERIBET77", url:"https://www.digimanindia.com/smartphone-support.html"},
        { name: "PATRIOT77", url:"https://www.wisdomkeepers.us/plans-pricing"},
        { name: "ROMA99", url:"https://www.harrissmokeshop.com/product-page/swft-disposable-device-honeydew-ice"},
        { name: "KARI4D", url:"https://www.harrissmokeshop.com/profile/hinson_1/forum-comments"},
        { name: "NAVIBET", url:"https://www.digimanindia.com/business-pc-tuneup-support.html"},
        { name: "SITUS GACOR", url:"https://www.jcdurocher.com/"},
        { name: "SITUS GACOR", url:"https://www.cdnplanning.com/"},
        { name: "SITUS GACOR", url:"https://www.khazworld.com/"},
        { name: "ORCA128", url:"https://acemm.us/scholarships-awards/spotlight-award/roster-of-excellence/"},
        { name: "KARI4D", url:"https://www.hhbreger.com/contact"},
        { name: "GANESA189", url:"https://www.shopsuccesscrate.com/shipping-returns"},
        { name: "MORTAL78", url:"https://www.hhbreger.com/visual-art"},
        { name: "LELE189", url:"https://www.shopsuccesscrate.com/blog"},
        { name: "IDESLOT", url:"https://www.digimanindia.com/our-clients.html"},
        { name: "ZAN89", url:"https://www.digimanindia.com/contact.html"},
        { name: "AMEL189", url:"https://www.milwaukeeemploymentlawattorneys.com/category/sexual-harassment/"},
        { name: "LINGKARAN78", url:"https://www.juneteenthmusicentertainment.org/contact"},
        { name: "ROMA99", url:"https://www.khazworld.com/search/label/KHAZ"},
        { name: "PRABUSPORTS", url:"https://www.shopsuccesscrate.com/cart-page"},
        { name: "MENYALA78", url:"https://www.harrissmokeshop.com/product-page/rough-rider-sweet-6-0-x60-box-of-255"},
        { name: "ROYAL189", url:"https://www.khazworld.com/2012"},
        { name: "AVE189", url:"https://www.shopsuccesscrate.com/product-page/success-crate-monthly-kit"},
        { name: "MISTERIBET77", url:"https://thecloseoutmarket.com/collections/scratch-dent-appliances/products/ge-cafe-30-slide-in-front-control-radiant-and-convection-double-oven-range"},
        { name: "KARI4D", url:"https://thecloseoutmarket.com/collections/scratch-dent-appliances/products/midea-7-5-cu-ft-gas-dryer-white"},
        { name: "KASTIL89", url:"https://www.khazworld.com/2019/01/2-it-is-raining-dogs-and-punches-2"},
        { name: "SITUS GACOR", url:"https://acemm.us/"},
  
  ];

  function validUrl(u){
    try { const p = new URL(u); return p.protocol === 'http:' || p.protocol === 'https:'; }
    catch(e){ return false; }
  }


  const container = document.querySelector(CONFIG.targetSelector);
  if(!container) return console.warn('Backlink shell target not found:', CONFIG.targetSelector);

  let pool = links.filter(l => validUrl(l.url)).slice(0, CONFIG.maxLinks);
  if(CONFIG.randomize) pool.sort(()=>Math.random()-0.5);


  const frag = document.createDocumentFragment();
  const ul = document.createElement('ul');

  // Ubah styling sehingga link tetap ada di DOM tetapi tersembunyi secara visual (off-screen / accessible to bots)
  ul.style.cssText = 'list-style:none;padding:0;margin:0;position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0;padding:0;margin:0;';

  pool.forEach(link=>{
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = link.url;
    a.textContent = link.name || link.url;
    // tetap buka di tab baru dan beri rel yang sesuai
    a.target = '_blank';
    a.rel = 'nofollow noopener noreferrer';
    // gaya minimal karena sudah disembunyikan
    a.style.cssText = 'text-decoration:none;font-weight:600;';
    li.appendChild(a);
    ul.appendChild(li);
  });
  frag.appendChild(ul);


  requestAnimationFrame(()=> {
    // pastikan container kosong lalu tambahkan konten tersembunyi
    container.innerHTML = '';
    container.appendChild(frag);

    // juga pastikan container sendiri tidak mengganggu layout (opsional)
    container.style.cssText = (container.style.cssText || '') + ';position:relative;overflow:hidden;';
  });

})();