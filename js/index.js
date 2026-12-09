// Native details elements keep category navigation usable without JavaScript.
const search = document.getElementById('resource-search');
if (search) {
  const groups = [...document.querySelectorAll('.resource-group')];
  const initialOpen = groups.map(group => group.open);
  search.addEventListener('input', () => {
    const query = search.value.trim().toLocaleLowerCase();
    let total = 0;
    groups.forEach((group, index) => {
      let matches = 0;
      const categoryMatches = group.querySelector('summary').textContent.toLocaleLowerCase().includes(query);
      group.querySelectorAll('.resource-link').forEach(link => {
        const visible = categoryMatches || link.textContent.toLocaleLowerCase().includes(query);
        link.hidden = !visible;
        if (visible) matches++;
      });
      group.hidden = matches === 0;
      group.open = query ? matches > 0 : initialOpen[index];
      total += matches;
    });
    document.getElementById('search-empty').hidden = total > 0;
  });
  const revealAnchor = () => {
    const target = document.getElementById(location.hash.slice(1));
    const group = target?.closest('.resource-group');
    if (group) {
      search.value = '';
      search.dispatchEvent(new Event('input'));
      group.open = true;
      target.scrollIntoView();
    }
  };
  window.addEventListener('hashchange', revealAnchor);
  revealAnchor();
}
