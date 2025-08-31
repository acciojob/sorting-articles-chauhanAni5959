// Data
const bands = [
  'The Plot in You', 'The Devil Wears Prada', 'Pierce the Veil',
  'Norma Jean', 'The Bled', 'Say Anything', 'The Midway State',
  'We Came as Romans', 'Counterparts', 'Oh, Sleeper',
  'A Skylit Drive', 'Anywhere But Here', 'An Old Dog'
];

// Remove leading "a", "an", "the" (case-insensitive) for sorting only
function stripArticle(title) {
  return title.replace(/^(a |an |the )/i, '').trim();
}

function renderSortedList() {
  const ul = document.getElementById('band');
  if (!ul) return;

  const sorted = [...bands].sort((a, b) =>
    stripArticle(a).localeCompare(stripArticle(b))
  );

  ul.innerHTML = sorted
    .map((title) => {
      // Optional: show sort key as a muted hint line
      const key = stripArticle(title);
      return `<li><div>${title}</div><span class="muted">${key}</span></li>`;
    })
    .join('');
}

document.addEventListener('DOMContentLoaded', renderSortedList);
