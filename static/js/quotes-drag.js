(() => {
  const list = document.querySelector('.quotes-list');
  const tiles = [...list.children];
  const topics = document.querySelector('.quote-topics');
  const tools = document.querySelector('.quote-tools');
  const search = tools.querySelector('input');
  const shuffle = document.querySelector('#shuffle-quotes-btn');
  const count = document.querySelector('.quote-count');
  const empty = document.querySelector('.quote-empty');
  let topic = '';

  // Size each grid slot to its contents, including after font or width changes.
  if ('ResizeObserver' in window) {
    const gap = parseFloat(getComputedStyle(list).rowGap);
    list.classList.add('packed');
    const step = parseFloat(getComputedStyle(list).gridAutoRows);
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        const height = entry.borderBoxSize?.[0]?.blockSize ?? entry.target.offsetHeight;
        if (height) entry.target.style.gridRowEnd = 'span ' + Math.ceil((height + gap) / step);
      }
    });
    tiles.forEach(tile => observer.observe(tile));
  }

  const normalise = text => text.toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
  const texts = tiles.map(tile => normalise(tile.textContent));
  if (matchMedia('(max-width: 380px)').matches) search.placeholder = 'Search…';

  function filter() {
    const query = normalise(search.value);
    let matches = 0;
    tiles.forEach((tile, i) => {
      tile.hidden = (topic && tile.dataset.topic !== topic) || !texts[i].includes(query);
      if (!tile.hidden) matches++;
    });
    for (const button of topics.children) {
      button.setAttribute('aria-pressed', button.dataset.topic === topic);
    }
    count.textContent = matches + (matches === 1 ? ' quote' : ' quotes');
    shuffle.disabled = matches < 2;
    empty.hidden = matches !== 0;
  }

  search.addEventListener('input', filter);
  topics.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    topic = button.dataset.topic;
    filter();
  });
  empty.querySelector('button').addEventListener('click', () => {
    topic = search.value = '';
    filter();
    search.focus();
  });
  topics.hidden = false;
  tools.hidden = false;
  filter();

  // Keep a custom order across visits, leaving newly added quotes at the front.
  const key = 'quoteOrder';
  try {
    const order = JSON.parse(localStorage.getItem(key) || '[]');
    const byId = new Map(tiles.map(tile => [tile.dataset.id, tile]));
    for (const id of order) {
      if (byId.has(id)) list.append(byId.get(id));
    }
  } catch { /* Storage may be unavailable. */ }

  function saveOrder() {
    try {
      localStorage.setItem(key, JSON.stringify([...list.children].map(tile => tile.dataset.id)));
    } catch { /* Reordering still works for this visit. */ }
  }

  shuffle.addEventListener('click', () => {
    const ordered = [...list.children];
    const visible = ordered.filter(tile => !tile.hidden);
    for (let i = visible.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [visible[i], visible[j]] = [visible[j], visible[i]];
    }
    if (visible[0] === ordered.find(tile => !tile.hidden)) visible.push(visible.shift());
    let next = 0;
    list.replaceChildren(...ordered.map(tile => tile.hidden ? tile : visible[next++]));
    saveOrder();
  });

  // Swap cards on drop so even a filtered collection keeps its original slots.
  let dragged;
  for (const tile of tiles) {
    tile.draggable = true;
    tile.addEventListener('dragstart', event => {
      if (event.target !== tile) return;
      dragged = tile;
      event.dataTransfer.setData('text/plain', tile.querySelector('blockquote').textContent);
      tile.classList.add('dragging');
    });
    tile.addEventListener('dragover', event => {
      if (!dragged || tile === dragged) return;
      event.preventDefault();
      tile.classList.add('drop-target');
    });
    tile.addEventListener('dragleave', () => tile.classList.remove('drop-target'));
    tile.addEventListener('drop', event => {
      if (!dragged || tile === dragged) return;
      event.preventDefault();
      const marker = document.createComment('swap');
      dragged.replaceWith(marker);
      tile.replaceWith(dragged);
      marker.replaceWith(tile);
      saveOrder();
    });
    tile.addEventListener('dragend', () => {
      dragged = null;
      tiles.forEach(item => item.classList.remove('dragging', 'drop-target'));
    });
  }
})();
