(() => {
  'use strict';
  const posters = [
  {
    "title": "2 Wild 2 Die",
    "image": "assets/games-online/2Wild2Die_512x512.png",
    "width": 512,
    "height": 512
  },
  {
    "title": "Aiko and the Wind Spirit",
    "image": "assets/games-online/AikoAndTheWindSpirit_thumb_512x512.png",
    "width": 512,
    "height": 512
  },
  {
    "title": "Born Wild",
    "image": "assets/games-online/BornWild_Thumb_500x500.png",
    "width": 500,
    "height": 500
  },
  {
    "title": "Bullets and Bounty",
    "image": "assets/games-online/BulletsAndBounty_thumb_512x512.png",
    "width": 512,
    "height": 512
  },
  {
    "title": "Fred’s Food Truck",
    "image": "assets/games-online/Fred_sFoodTruck_thumb_512x512.png",
    "width": 512,
    "height": 512
  },
  {
    "title": "Hand of Anubis",
    "image": "assets/games-online/HandOfAnubis_Thumb_500x500.png",
    "width": 500,
    "height": 500
  },
  {
    "title": "Le Viking",
    "image": "assets/games-online/LeViking_thumb_512x512.png",
    "width": 512,
    "height": 512
  },
  {
    "title": "Outlaws",
    "image": "assets/games-online/Outlaws_Thumb_500x500.png",
    "width": 500,
    "height": 500
  },
  {
    "title": "Rotten",
    "image": "assets/games-online/Rotten_Thumb_500x500.png",
    "width": 500,
    "height": 500
  },
  {
    "title": "Six Six Six",
    "image": "assets/games-online/SixSixSix_thumb_512x512.png",
    "width": 512,
    "height": 512
  },
  {
    "title": "Stormforged",
    "image": "assets/games-online/Stormforged_thumb_500x500.png",
    "width": 500,
    "height": 500
  },
  {
    "title": "The Luxe",
    "image": "assets/games-online/TheLuxe_thumb_512x512.png",
    "width": 512,
    "height": 512
  },
  {
    "title": "Chaos Crew",
    "image": "assets/games-online/Thumb_500x500.png",
    "width": 500,
    "height": 500
  },
  {
    "title": "Tiger Legends",
    "image": "assets/games-online/TigerLegends_thumb_512x512.png",
    "width": 512,
    "height": 512
  },
  {
    "title": "Ze Zeus",
    "image": "assets/games-online/ZeZeus_thumb_512x512.png",
    "width": 512,
    "height": 512
  }
];
  const banners = [
    {
      "title": "Champions Roster",
      "image": "assets/games-online/gallery-2/Web_Banner_Hero_2025_150dpi.png",
      "width": 884,
      "height": 1092
    },
    {
      "title": "Champions Roster — Fade",
      "image": "assets/games-online/gallery-2/Web_Banner_Hero_2025_150dpi_Trans.png",
      "width": 884,
      "height": 1092
    },
    {
      "title": "The Portal — Large",
      "image": "assets/games-online/gallery-2/banner big.png",
      "width": 1556,
      "height": 1744
    },
    {
      "title": "The Portal — Large, Fade",
      "image": "assets/games-online/gallery-2/banner-big.png",
      "width": 1556,
      "height": 1744
    },
    {
      "title": "The Portal — Hero",
      "image": "assets/games-online/gallery-2/Web_Banner_Hero.png",
      "width": 424,
      "height": 524
    },
    {
      "title": "The Portal — Hero V2",
      "image": "assets/games-online/gallery-2/Web_Banner_Hero V2.png",
      "width": 424,
      "height": 524
    },
    {
      "title": "The Portal — Hero V3",
      "image": "assets/games-online/gallery-2/Web_Banner_Hero V3.png",
      "width": 424,
      "height": 524
    },
    {
      "title": "The Portal — Mini Hero",
      "image": "assets/games-online/gallery-2/Web_Banner_Mini_Hero_424x154.png",
      "width": 424,
      "height": 154
    },
    {
      "title": "Tribal Chief",
      "image": "assets/games-online/gallery-2/RBE_Banner_Solo_WebSp_XX (1).png",
      "width": 1100,
      "height": 472
    },
    {
      "title": "Bodacious Becky",
      "image": "assets/games-online/gallery-2/RBE_Banner_Solo_WebSp_XX.png",
      "width": 1100,
      "height": 472
    },
    {
      "title": "Solo Event — Red Smoke",
      "image": "assets/games-online/gallery-2/WEB_Banner_RBE_BM0528_Solo.png",
      "width": 750,
      "height": 320
    },
    {
      "title": "Solo Event — Royal Chest",
      "image": "assets/games-online/gallery-2/WEB_Banner_RBE_KM_10-1.png",
      "width": 750,
      "height": 320
    },
    {
      "title": "Entourage",
      "image": "assets/games-online/gallery-2/Banner_Entourage.png",
      "width": 940,
      "height": 373
    },
    {
      "title": "Best of 2023",
      "image": "assets/games-online/gallery-2/WebStepUp_Banner_BO23.png",
      "width": 829,
      "height": 327
    },
    {
      "title": "Entitled",
      "image": "assets/games-online/gallery-2/WebStepUp_Banner_CG_1215.png",
      "width": 829,
      "height": 327
    },
    {
      "title": "Rock ’N’ Reigns",
      "image": "assets/games-online/gallery-2/WebStepUp_Banner_RRR_206.png",
      "width": 829,
      "height": 327
    },
    {
      "title": "Sensational Sherri",
      "image": "assets/games-online/gallery-2/WebStepUp_Banner_SM_1201.png",
      "width": 829,
      "height": 327
    },
    {
      "title": "Bonus Rewards",
      "image": "assets/games-online/gallery-2/Web_Banner_Bonus_Rewards_424x154.png",
      "width": 424,
      "height": 154
    },
    {
      "title": "Calendar Events",
      "image": "assets/games-online/gallery-2/Web_Banner_Calendar_Events_424x154.png",
      "width": 424,
      "height": 154
    },
    {
      "title": "Fan Voting",
      "image": "assets/games-online/gallery-2/Web_Banner_Fan_Voting_424x154.png",
      "width": 424,
      "height": 154
    },
    {
      "title": "News Report",
      "image": "assets/games-online/gallery-2/Web_Banner_News_424x154.png",
      "width": 424,
      "height": 154
    },
    {
      "title": "Superstar Guide",
      "image": "assets/games-online/gallery-2/Web_Banner_SS_Guide_424x154.png",
      "width": 424,
      "height": 154
    },
    {
      "title": "Shop",
      "image": "assets/games-online/gallery-2/Web_Banner_Shop_424x154.png",
      "width": 424,
      "height": 154
    },
    {
      "title": "Special Offer",
      "image": "assets/games-online/gallery-2/Web_Banner_Special_Offers_424x154.png",
      "width": 424,
      "height": 154
    },
    {
      "title": "Coins & Gems",
      "image": "assets/games-online/gallery-2/Coin Gem Web 2025 Banner Art Trans.png",
      "width": 1920,
      "height": 1080
    },
    {
      "title": "Web Banner Layout",
      "image": "assets/games-online/gallery-2/Web_Banners.png",
      "width": 500,
      "height": 2606
    }
  ];
  const grid = document.getElementById('games-grid');
  if (!grid) return;
  const bannerGrid = document.getElementById('games-banner-grid');
  const posterSet = {items: posters, label: 'Games Online', kind: 'game poster'};
  const bannerSet = {items: banners, label: 'Games Online Gallery 2', kind: 'game banner'};
  let selected = 0, activeSet = posterSet, opener, previousOverflow = '';
  const dialog = document.createElement('dialog');
  dialog.className = 'other-lightbox games-lightbox';
  dialog.setAttribute('aria-labelledby', 'games-lightbox-title');
  dialog.innerHTML = `<div class="other-lightbox-bar"><p id="games-lightbox-index"></p><button type="button" class="other-lightbox-close" aria-label="Đóng ảnh game">×</button></div>
    <div class="other-lightbox-layout"><div class="other-image-viewport" tabindex="0" aria-label="Vùng xem ảnh game"><img alt=""><p class="other-image-status" role="status" hidden></p></div>
    <div class="other-lightbox-details"><h2 id="games-lightbox-title"></h2><p id="games-lightbox-meta"></p><button type="button" class="other-action games-zoom" aria-pressed="false">Phóng to 2×</button><a class="other-action other-download" download>Tải PNG gốc ↓</a><div class="other-lightbox-nav"><button type="button" class="other-action games-prev" aria-label="Ảnh game trước">← Trước</button><button type="button" class="other-action games-next" aria-label="Ảnh game tiếp theo">Tiếp →</button></div><p>Dùng ← → để chuyển ảnh, Esc để đóng.</p></div></div>`;
  document.body.appendChild(dialog);
  const image = dialog.querySelector('img');
  const viewport = dialog.querySelector('.other-image-viewport');
  const zoom = dialog.querySelector('.games-zoom');
  const status = dialog.querySelector('.other-image-status');
  function resetZoom() {
    viewport.classList.remove('is-zoomed');
    zoom.setAttribute('aria-pressed', 'false');
    zoom.textContent = 'Phóng to 2×';
    viewport.scrollTo(0, 0);
  }
  function showPoster(index) {
    const {items, label, kind} = activeSet;
    selected = (index + items.length) % items.length;
    const poster = items[selected];
    resetZoom();
    image.hidden = false;
    status.hidden = true;
    image.src = encodeURI(poster.image);
    image.alt = `${poster.title} — ${kind}`;
    viewport.style.setProperty('--other-zoom-width', `${poster.width * 2}px`);
    dialog.querySelector('#games-lightbox-title').textContent = poster.title;
    dialog.querySelector('#games-lightbox-index').textContent = `${selected + 1} / ${items.length} — ${label}`;
    dialog.querySelector('#games-lightbox-meta').textContent = `${poster.width} × ${poster.height} px · PNG gốc`;
    const download = dialog.querySelector('.other-download');
    download.href = encodeURI(poster.image);
    download.download = poster.image.split('/').pop();
  }
  function openLightbox(set, index, button) {
    opener = button;
    activeSet = set;
    showPoster(index);
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    dialog.querySelector('.other-lightbox-close').focus();
  }
  posters.forEach((poster, index) => {
    const card = document.createElement('article');
    card.className = 'card';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cardbutton';
    button.setAttribute('aria-label', 'Xem poster ' + poster.title);
    const frame = document.createElement('div');
    frame.className = 'poster';
    const preview = document.createElement('img');
    Object.assign(preview, {src: poster.image, alt: poster.title + ' — game poster', width: poster.width, height: poster.height, loading: 'lazy', decoding: 'async'});
    frame.appendChild(preview);
    button.appendChild(frame);
    button.addEventListener('click', () => openLightbox(posterSet, index, button));
    const meta = document.createElement('div');
    meta.className = 'cardmeta';
    const copy = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = poster.title;
    const size = document.createElement('p');
    size.textContent = `PNG · ${poster.width} × ${poster.height}`;
    const download = document.createElement('a');
    download.className = 'games-download';
    download.textContent = 'Tải PNG ↓';
    download.href = encodeURI(poster.image);
    download.download = poster.image.split('/').pop();
    download.setAttribute('aria-label', 'Tải poster ' + poster.title);
    copy.append(title, size, download);
    const number = document.createElement('span');
    number.className = 'num';
    number.textContent = String(index + 1).padStart(2, '0');
    meta.append(copy, number);
    card.append(button, meta);
    grid.appendChild(card);
  });
  if (bannerGrid) banners.forEach((banner, index) => {
    const src = encodeURI(banner.image);
    const card = document.createElement('article');
    card.className = 'banner-card';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'banner-button';
    button.setAttribute('aria-label', 'Xem banner ' + banner.title);
    const frame = document.createElement('div');
    frame.className = 'banner-frame';
    const preview = document.createElement('img');
    Object.assign(preview, {alt: `${banner.title} — game banner`, width: banner.width, height: banner.height, loading: 'lazy', decoding: 'async', src});
    frame.appendChild(preview);
    button.appendChild(frame);
    button.addEventListener('click', () => openLightbox(bannerSet, index, button));
    const meta = document.createElement('div');
    meta.className = 'banner-meta';
    const copy = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = banner.title;
    const size = document.createElement('p');
    size.textContent = `PNG · ${banner.width} × ${banner.height}`;
    const download = document.createElement('a');
    download.className = 'banner-download';
    download.textContent = 'Tải PNG ↓';
    download.href = src;
    download.download = banner.image.split('/').pop();
    download.setAttribute('aria-label', 'Tải banner ' + banner.title);
    copy.append(title, size, download);
    const number = document.createElement('span');
    number.className = 'num';
    number.textContent = String(index + 1).padStart(2, '0');
    meta.append(copy, number);
    card.append(button, meta);
    bannerGrid.appendChild(card);
  });
  image.addEventListener('load', () => { status.hidden = true; });
  image.addEventListener('error', () => {
    image.hidden = true;
    status.hidden = false;
    status.textContent = 'Không mở được ảnh. Hãy tải lại trang hoặc tải file PNG.';
  });
  dialog.querySelector('.other-lightbox-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.games-prev').addEventListener('click', () => showPoster(selected - 1));
  dialog.querySelector('.games-next').addEventListener('click', () => showPoster(selected + 1));
  zoom.addEventListener('click', () => {
    const enlarged = viewport.classList.toggle('is-zoomed');
    zoom.setAttribute('aria-pressed', String(enlarged));
    zoom.textContent = enlarged ? 'Vừa khung ảnh' : 'Phóng to 2×';
    viewport.scrollTo(0, 0);
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    if (viewport.classList.contains('is-zoomed')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      event.stopPropagation();
      showPoster(selected + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    resetZoom();
    if (opener?.isConnected) opener.focus();
  });
  window.addEventListener('hashchange', () => { if (dialog.open) dialog.close(); });
  document.querySelectorAll('#collection-tabs [data-collection]').forEach(tab => {
    tab.addEventListener('click', () => { if (dialog.open) dialog.close(); });
  });
})();
