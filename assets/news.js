(() => {
  const feed = document.querySelector('[data-news-limit]');
  const state = document.querySelector('#news-state');
  if (!feed || !state) return;
  const more = document.querySelector('#more-news');
  const pageSize = Math.max(1, Number(feed.dataset.newsLimit) || 3);
  const formatDate = new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Moscow'
  });
  let posts = [];
  let shown = 0;

  function groupPosts(items) {
    return items;
  }

  function card(post) {
    const article = document.createElement('article');
    article.className = 'news-card';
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
      state.textContent = 'Локальная лента новостей сейчас недоступна.';
    }
  })();
})();
