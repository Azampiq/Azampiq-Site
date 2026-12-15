(() => {
  const feed = document.querySelector('[data-news-limit]');
  const state = document.querySelector('#news-state');
  if (!feed || !state) return;
  const more = document.querySelector('#more-news');
  const pageSize = Math.max(1, Number(feed.dataset.newsLimit) || 3);
  const photoPath = /^\/news-data\/photos\/[a-f0-9]{64}\.(?:jpg|png|webp)$/;
  const formatDate = new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Moscow'
  });
  let posts = [];
  let shown = 0;

  function groupPosts(items) {
    const groups = [];
    const albums = new Map();
    for (const post of items) {
      let group = typeof post.album === 'string' && post.album
        ? albums.get(post.album) : null;
      if (!group && !post.album && post.photo) {
        const previous = groups.at(-1);
        const last = previous?.items.at(-1);
        if (previous?.legacy && last?.photo && last.id - post.id === 1 &&
            Math.abs(last.date - post.date) <= 5 && previous.items.length < 10 &&
            (previous.items.every(item => !item.text) || !post.text)) {
          group = previous;
        }
      }
      if (!group) {
        group = {items: [], legacy: !post.album};
        groups.push(group);
        if (post.album) albums.set(post.album, group);
      }
      group.items.push(post);
    }
    return groups.map(group => {
      const caption = group.items.find(item => item.text) || group.items.at(-1);
      return {
        id: caption.id,
        date: caption.date,
        text: caption.text,
        photos: group.items.filter(item => photoPath.test(item.photo))
          .sort((a, b) => a.id - b.id).map(item => item.photo)
      };
    });
  }

  function card(post) {
    const article = document.createElement('article');
    article.className = 'news-card';
    if (post.photos.length) {
      const gallery = document.createElement('div');
      gallery.className = 'news-gallery';
      gallery.dataset.count = String(Math.min(post.photos.length, 4));
      gallery.setAttribute('aria-label', post.photos.length === 1
        ? 'Фото публикации' : `Фото публикации: ${post.photos.length}`);
      post.photos.forEach((source, index) => {
        const image = document.createElement('img');
        image.alt = `Фото ${index + 1} из ${post.photos.length}`;
        image.loading = 'lazy';
        image.decoding = 'async';
        image.width = 640;
        image.height = 360;
        image.addEventListener('error', () => image.remove(), {once: true});
        image.src = source;
        gallery.append(image);
      });
      article.append(gallery);
    }
    const content = document.createElement('div');
    content.className = 'news-card-content';
    const date = document.createElement('time');
    const published = new Date(post.date * 1000);
    date.dateTime = published.toISOString();
    date.textContent = formatDate.format(published);
    content.append(date);
    if (post.text) {
      const excerpt = document.createElement('p');
      const characters = Array.from(post.text);
      excerpt.textContent = characters.length > 420
        ? characters.slice(0, 420).join('').trimEnd() + '…' : post.text;
      content.append(excerpt);
    }
    const link = document.createElement('a');
    link.href = `https://t.me/riotmine_smp/${post.id}`;
    link.textContent = 'Открыть в Telegram';
    content.append(link);
    article.append(content);
    return article;
  }

  function showNext() {
    const batch = posts.slice(shown, shown + pageSize);
    feed.append(...batch.map(card));
    shown += batch.length;
    if (more) more.hidden = shown >= posts.length;
  }

  more?.addEventListener('click', showNext);
  (async () => {
    try {
      const response = await fetch('/news-data/feed.json', {cache: 'no-cache'});
      if (response.status === 404) {
        state.textContent = 'Публикаций пока нет.';
        return;
      }
      if (!response.ok) throw new Error('Feed unavailable');
      const items = (await response.json()).filter(post =>
        Number.isSafeInteger(post.id) && post.id > 0 &&
        Number.isSafeInteger(post.date) && post.date > 0 && post.date < 253402300800)
        .sort((a, b) => b.date - a.date || b.id - a.id);
      posts = groupPosts(items);
      if (posts.length) {
        state.hidden = true;
        showNext();
      } else {
        state.textContent = 'Публикаций пока нет.';
      }
    } catch {
      state.textContent = 'Лента сейчас недоступна. Новости можно посмотреть в Telegram.';
    }
  })();
})();
