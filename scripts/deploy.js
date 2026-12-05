const fs = require('fs-extra');
const path = require('path');

console.log('🚀 Starting deployment process...\n');

const buildDir = path.join(__dirname, '../build');
const rootDir = path.join(__dirname, '..');

// Keep these crawlable summaries aligned with the page content in src/pages.
// The React app replaces this fallback as soon as it starts, so interactions and
// visual behavior remain owned by the existing React components.
const staticPages = [
  {
    path: '',
    title: 'Joey Audi — Audiovisual marketing and events',
    description: 'Audiovisual marketing and events. Videos, branding, and live events. Based in Tampere. English, Arabic, and French.',
    heading: 'Joey Audi',
    paragraphs: [
      'I do the videos, the branding, and the events those things are for.',
      'At Onepress I cut 60+ videos a month across five channels. At CLINT I ran 30+ events a year, including nights for about 600 people, and brought in €9,000 in sponsorships. Before that I did the AV at Paidia, the gaming floor in Nokia Arena.',
      "I'm in Tampere. I speak English, Arabic, and French. Email: contact@joeyaudi.com"
    ]
  },
  {
    path: 'work',
    title: 'Work | Joey Audi',
    description: 'Selected work and the rest of it. Events, video, photography, and school projects by Joey Audi.',
    heading: 'Work',
    paragraphs: [
      'The first four pieces are Nokia Arena, a portrait session with Ioana, the virtual production thesis, and a Minecraft sitsit for CLINT.',
      'After that: cruise branding, school films, renders, and tests. Jobs and school are further down the page.',
      'Email: contact@joeyaudi.com'
    ]
  }
];

const redirects = [
  { path: 'about', to: '/#experience' },
  { path: 'portfolio', to: '/work' },
  { path: 'contact', to: '/#contact' }
];

const itemsToCopy = [
  'index.html',
  'asset-manifest.json',
  'manifest.json',
  'robots.txt',
  'static'
];

// Files that should stay in root (not overwritten)
const preservedFiles = [
  '.git',
  '.gitignore',
  'node_modules',
  'src',
  'public',
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'scripts',
  'build',
  'Media',
  'CNAME',
  '404.html',
  '.nojekyll',
  'README.md',
  'AGENTS.md'
];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function createFallbackMarkup(page) {
  const links = staticPages.map(linkPage => {
    const href = linkPage.path ? '/' + linkPage.path : '/';
    const label = linkPage.path || 'Home';
    return '<a href="' + href + '">' + escapeHtml(label) + '</a>';
  }).join(' ');

  const paragraphs = page.paragraphs.map(paragraph =>
    '<p>' + escapeHtml(paragraph) + '</p>'
  ).join('');

  return '<main class="container" aria-labelledby="static-page-title">' +
    '<h1 id="static-page-title">' + escapeHtml(page.heading) + '</h1>' +
    paragraphs +
    '<nav aria-label="Main navigation">' + links + '</nav>' +
    '</main>';
}

function renderStaticPage(template, page) {
  const title = '<title>' + escapeHtml(page.title) + '</title>';
  const description = '<meta name="description" content="' + escapeHtml(page.description) + '" />';
  const canonicalUrl = 'https://joeyaudi.com' + (page.path ? '/' + page.path : '/');
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, title);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, description);
  html = html.replace('</head>', '<link rel="canonical" href="' + canonicalUrl + '" />' +
    '<meta property="og:title" content="' + escapeHtml(page.title) + '" />' +
    '<meta property="og:description" content="' + escapeHtml(page.description) + '" />' +
    '<meta property="og:url" content="' + canonicalUrl + '" />' +
    '</head>');

  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Could not find the expected React root in build/index.html.');
  }

  return html.replace(
    '<div id="root"></div>',
    '<div id="root">' + createFallbackMarkup(page) + '</div>'
  );
}

async function writeStaticPages(template) {
  for (const page of staticPages.slice(1)) {
    const pageDir = path.join(rootDir, page.path);
    await fs.ensureDir(pageDir);
    await fs.writeFile(
      path.join(pageDir, 'index.html'),
      renderStaticPage(template, page),
      'utf8'
    );
    console.log('✅ Generated crawlable route: /' + page.path);
  }

  const homePage = staticPages[0];
  await fs.writeFile(
    path.join(rootDir, 'index.html'),
    renderStaticPage(template, homePage),
    'utf8'
  );
}

async function writeRedirects() {
  for (const redirect of redirects) {
    const pageDir = path.join(rootDir, redirect.path);
    await fs.ensureDir(pageDir);
    const html = '<!DOCTYPE html>\n' +
      '<html lang="en">\n' +
      '<head>\n' +
      '  <meta charset="utf-8" />\n' +
      '  <title>Redirecting | Joey Audi</title>\n' +
      '  <link rel="canonical" href="https://joeyaudi.com' + redirect.to + '" />\n' +
      '  <meta http-equiv="refresh" content="0; url=' + redirect.to + '" />\n' +
      '  <script>location.replace(' + JSON.stringify(redirect.to) + ');</script>\n' +
      '</head>\n' +
      '<body>\n' +
      '  <p><a href="' + redirect.to + '">Continue</a></p>\n' +
      '</body>\n' +
      '</html>\n';
    await fs.writeFile(path.join(pageDir, 'index.html'), html, 'utf8');
    console.log('✅ Redirect: /' + redirect.path + ' -> ' + redirect.to);
  }
}

async function deploy() {
  try {
    if (!fs.existsSync(buildDir)) {
      console.error('❌ Build directory not found. Run "npm run build" first.');
      process.exit(1);
    }

    console.log('📦 Copying build files to root...\n');

    for (const item of itemsToCopy) {
      const srcPath = path.join(buildDir, item);
      const destPath = path.join(rootDir, item);

      if (fs.existsSync(srcPath)) {
        if (fs.existsSync(destPath) && !preservedFiles.includes(item)) {
          await fs.remove(destPath);
        }

        await fs.copy(srcPath, destPath);
        console.log('✅ Copied: ' + item);
      } else {
        console.log('⚠️  Skipped (not found): ' + item);
      }
    }

    const builtIndexPath = path.join(buildDir, 'index.html');
    const builtIndex = await fs.readFile(builtIndexPath, 'utf8');
    await writeStaticPages(builtIndex);
    await writeRedirects();

    console.log('\n✨ Deployment files are ready.');
    console.log('\n📝 Next steps:');
    console.log('   1. Review the changes: git status');
    console.log('   2. Commit the generated deployment files and source changes');
    console.log('   3. Push to GitHub: git push origin main');
    console.log('\n🌐 The crawlable pages will be served at joeyaudi.com after publishing.\n');
  } catch (error) {
    console.error('❌ Deployment failed:', error.message);
    process.exit(1);
  }
}

deploy();
