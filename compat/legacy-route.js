// Old portfolio and notebook entries shared one page per language.
const destination = new URL(document.querySelector('a[rel="canonical"]').href);
const fragment = location.hash.slice(1);
const section = destination.pathname.split('/').filter(Boolean).pop();
const prefix = section === 'work' ? 'p-' : section === 'journal' ? 'n-' : '';
if (prefix && fragment.startsWith(prefix)) {
  const slug = fragment.slice(prefix.length);
  const available = document.body.dataset.entries.split(' ');
  if (available.includes(slug)) {
    const kind = section === 'work' ? 'project' : 'note';
    destination.pathname = destination.pathname.replace(/[^/]+\/$/, 'read/' + kind + '-' + slug + '/');
  }
}
if (section === 'practice') {
  const sections = {
    cases: 'practice-decisions', collab: 'practice-collaboration',
    flow: 'practice-documents', 'planning-docs': 'practice-documents',
    'functional-spec': 'practice-documents', ax: 'practice-ai',
    'ax-service': 'practice-ai', 'ax-work': 'practice-ai'
  };
  if (Object.hasOwn(sections, fragment)) destination.hash = sections[fragment];
}
destination.search = location.search;
location.replace(destination.href);
