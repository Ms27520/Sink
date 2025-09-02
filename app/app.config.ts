export default defineAppConfig({
  title: 'ManGoSink',
  email: '1@11l.nl',
  github: 'https://s.11l.nl/github',
  twitter: 'https://s.11l.nl/kai',
  telegram: 'https://s.11l.nl/telegram',
  mastodon: 'https://s.11l.nl/mastodon',
  blog: 'https://s.11l.nl/blog',
  description: 'A Simple / Speedy / Secure Link Shortener with Analytics, 100% run on Cloudflare.',
  image: 'https://sink.cool/banner.png',
  previewTTL: 300, // 5 minutes
  slugRegex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/i,
  reserveSlug: [
    'dashboard',
  ],
})
