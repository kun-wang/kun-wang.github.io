const filters = document.querySelector('#paper-filters')
const groups = document.querySelectorAll('.pub-group')

function filterPublications() {
  const { topic, year } = filters.elements
  let count = 0
  for (const group of groups) {
    const before = count
    for (const paper of group.querySelectorAll('.pub-entry')) {
      const matchesTopic = !topic.value || paper.dataset.topics.split(' ').includes(topic.value)
      const matchesYear = !year.value || paper.dataset.year === year.value
      paper.hidden = !(matchesTopic && matchesYear)
      if (!paper.hidden) count++
    }
    group.hidden = before === count
  }
  filters.querySelector('output').textContent = count
    ? count + (count === 1 ? ' result' : ' results')
    : 'No matches. Try another topic or year.'
}

filters.addEventListener('change', filterPublications)
filters.addEventListener('reset', () => queueMicrotask(filterPublications))
window.addEventListener('pageshow', filterPublications)
filters.hidden = false
filterPublications()
