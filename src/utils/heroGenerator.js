// Generates a unique HTML hero section for each business
// Each business gets a distinct color palette and layout style

const colorPalettes = [
  { bg: '#0f1923', accent: '#e8c547', text: '#f5f0e8', sub: '#9ba8b5', style: 'dark-gold' },
  { bg: '#1a0a2e', accent: '#c084fc', text: '#f3e8ff', sub: '#a78bca', style: 'deep-purple' },
  { bg: '#0d2137', accent: '#38bdf8', text: '#e0f2fe', sub: '#7ab8d4', style: 'ocean-blue' },
  { bg: '#1c1917', accent: '#fb923c', text: '#fef3e2', sub: '#a8917e', style: 'warm-ember' },
  { bg: '#042f2e', accent: '#34d399', text: '#ecfdf5', sub: '#6bbbaa', style: 'forest-green' },
  { bg: '#1e1b4b', accent: '#f472b6', text: '#fdf2f8', sub: '#b89bc0', style: 'midnight-rose' },
  { bg: '#18181b', accent: '#facc15', text: '#fefce8', sub: '#a3a3a3', style: 'black-yellow' },
  { bg: '#0c0a09', accent: '#f97316', text: '#fff7ed', sub: '#a8a29e', style: 'carbon-orange' },
];

const layoutStyles = ['centered', 'split', 'bold-left', 'minimal'];

function getPalette(businessName) {
  let hash = 0;
  for (let i = 0; i < businessName.length; i++) {
    hash = businessName.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colorPalettes[Math.abs(hash) % colorPalettes.length];
}

function getLayout(businessName) {
  let hash = 0;
  for (let i = 0; i < businessName.length; i++) {
    hash = (hash * 31 + businessName.charCodeAt(i)) >>> 0;
  }
  return layoutStyles[hash % layoutStyles.length];
}

function getTagline(category) {
  const taglines = {
    'Restaurant': ['Exceptional dining, unforgettable flavors.', 'Where every meal tells a story.', 'Taste the difference quality makes.'],
    'Café': ['Your daily ritual, perfected.', 'Good coffee. Great moments.', 'Where conversations begin.'],
    'Beauty Salon': ['Look your best. Feel your best.', 'Confidence starts here.', 'Your transformation awaits.'],
    'Hair Care': ['Every cut tells your story.', 'Style that speaks for you.', 'Expert care for every strand.'],
    'Fitness & Gym': ['Your strongest self starts here.', 'Push limits. Break barriers.', 'Results you can see. Feel. Live.'],
    'Auto Repair': ['Trusted repairs. Every time.', 'Keep moving. We\'ve got you covered.', 'Expert care for your vehicle.'],
    'Plumbing': ['Fast. Reliable. Done right.', 'Your home, our expertise.', 'No job too big or small.'],
    'Dental Practice': ['Healthy smiles, happy lives.', 'Gentle care for your whole family.', 'Smile with confidence.'],
    'Medical Practice': ['Your health, our priority.', 'Compassionate care, expert results.', 'Caring for our community.'],
    'Law Office': ['Experienced advocacy. Real results.', 'Your rights. Our mission.', 'Justice you can count on.'],
    'Real Estate': ['Find the home you deserve.', 'Your dream home is closer than you think.', 'Local experts. Proven results.'],
    'Retail Store': ['Quality you can trust.', 'Curated for those who care.', 'Discover something remarkable.'],
    'Pet Services': ['Loving care for your furry family.', 'They deserve the best. We agree.', 'Expert care, wagging tails.'],
    'Landscaping': ['Beautiful spaces. Lasting impressions.', 'Your outdoor vision, realized.', 'Green spaces that inspire.'],
    'Cleaning Services': ['Spotless results, every time.', 'Your space, reimagined clean.', 'We handle the mess. You enjoy the rest.'],
  };

  const options = taglines[category] || [
    'Excellence in everything we do.',
    'Serving our community with pride.',
    'Quality service you can count on.',
  ];

  return options[Math.floor(Math.random() * options.length)];
}

export function generateHeroHTML(business) {
  const palette = getPalette(business.name);
  const layout = getLayout(business.name);
  const tagline = getTagline(business.category);
  const initial = business.name.charAt(0).toUpperCase();
  const firstName = business.name.split(' ')[0];

  const commonStyles = `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Syne', 'Helvetica Neue', sans-serif; background: ${palette.bg}; }
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400&display=swap');
  `;

  if (layout === 'centered') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${business.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:ital,wght@0,300;0,400;1,300&display=swap" rel="stylesheet">
<style>
${commonStyles}
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 60px 40px;
  position: relative;
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  width: 600px; height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, ${palette.accent}18 0%, transparent 70%);
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.logo-mark {
  width: 80px; height: 80px;
  background: ${palette.accent};
  border-radius: 20px;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif;
  font-size: 36px; font-weight: 800;
  color: ${palette.bg};
  margin: 0 auto 40px;
  letter-spacing: -1px;
}
.eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 11px; font-weight: 400;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: ${palette.accent};
  margin-bottom: 20px;
}
h1 {
  font-family: 'Syne', sans-serif;
  font-size: clamp(42px, 8vw, 80px);
  font-weight: 800;
  color: ${palette.text};
  line-height: 1;
  letter-spacing: -2px;
  margin-bottom: 24px;
}
.tagline {
  font-family: 'DM Sans', sans-serif;
  font-size: 18px; font-weight: 300;
  color: ${palette.sub};
  max-width: 480px;
  line-height: 1.6;
  margin: 0 auto 48px;
}
.cta {
  display: inline-block;
  padding: 16px 44px;
  background: ${palette.accent};
  color: ${palette.bg};
  font-family: 'Syne', sans-serif;
  font-size: 14px; font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-decoration: none;
  border-radius: 4px;
  transition: opacity 0.2s;
}
.cta:hover { opacity: 0.85; }
.address {
  margin-top: 60px;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px; font-weight: 300;
  color: ${palette.sub};
  opacity: 0.6;
  letter-spacing: 1px;
}
</style>
</head>
<body>
<div class="hero">
  <div class="logo-mark">${initial}</div>
  <p class="eyebrow">${business.category}</p>
  <h1>${business.name}</h1>
  <p class="tagline">${tagline}</p>
  <a href="#contact" class="cta">Get In Touch</a>
  <p class="address">${business.address}</p>
</div>
</body>
</html>`;
  }

  if (layout === 'split') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${business.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:ital,wght@0,300;0,400;1,300&display=swap" rel="stylesheet">
<style>
${commonStyles}
.hero {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
}
@media (max-width: 768px) { .hero { grid-template-columns: 1fr; } .visual { display: none; } }
.content {
  display: flex; flex-direction: column;
  justify-content: center; padding: 80px 60px;
}
.visual {
  background: ${palette.accent}15;
  display: flex; align-items: center; justify-content: center;
  position: relative; overflow: hidden;
}
.visual::after {
  content: '${initial}';
  font-family: 'Syne', sans-serif;
  font-size: 280px; font-weight: 800;
  color: ${palette.accent};
  opacity: 0.12;
  position: absolute;
  line-height: 1;
}
.big-initial {
  font-family: 'Syne', sans-serif;
  font-size: 120px; font-weight: 800;
  color: ${palette.accent};
  line-height: 1;
  position: relative; z-index: 1;
}
.eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 11px; font-weight: 400;
  letter-spacing: 4px; text-transform: uppercase;
  color: ${palette.accent}; margin-bottom: 20px;
}
h1 {
  font-family: 'Syne', sans-serif;
  font-size: clamp(36px, 5vw, 64px); font-weight: 800;
  color: ${palette.text}; line-height: 1.05;
  letter-spacing: -2px; margin-bottom: 24px;
}
.tagline {
  font-family: 'DM Sans', sans-serif;
  font-size: 17px; font-weight: 300;
  color: ${palette.sub}; line-height: 1.7;
  margin-bottom: 48px; max-width: 380px;
}
.cta {
  display: inline-block; padding: 16px 40px;
  background: transparent;
  border: 2px solid ${palette.accent};
  color: ${palette.accent};
  font-family: 'Syne', sans-serif;
  font-size: 13px; font-weight: 700;
  letter-spacing: 1px; text-transform: uppercase;
  text-decoration: none; border-radius: 3px;
  width: fit-content;
}
.phone {
  margin-top: 48px;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px; color: ${palette.sub};
  opacity: 0.5; letter-spacing: 1px;
}
</style>
</head>
<body>
<div class="hero">
  <div class="content">
    <p class="eyebrow">${business.category}</p>
    <h1>${business.name}</h1>
    <p class="tagline">${tagline}</p>
    <a href="#contact" class="cta">Contact Us</a>
    <p class="phone">${business.phone || business.address}</p>
  </div>
  <div class="visual">
    <span class="big-initial">${initial}</span>
  </div>
</div>
</body>
</html>`;
  }

  if (layout === 'bold-left') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${business.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:ital,wght@0,300;0,400;1,300&display=swap" rel="stylesheet">
<style>
${commonStyles}
.hero {
  min-height: 100vh;
  display: flex; flex-direction: column;
  justify-content: space-between;
  padding: 60px;
  position: relative; overflow: hidden;
}
.top-bar {
  display: flex; justify-content: space-between; align-items: center;
}
.logo {
  font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800;
  color: ${palette.text}; letter-spacing: -0.5px;
}
.badge {
  font-family: 'DM Sans', sans-serif; font-size: 11px; font-weight: 400;
  letter-spacing: 3px; text-transform: uppercase;
  color: ${palette.accent};
  border: 1px solid ${palette.accent}40;
  padding: 6px 14px; border-radius: 20px;
}
.main {
  flex: 1; display: flex; flex-direction: column;
  justify-content: center; max-width: 800px;
  padding: 60px 0;
}
.accent-line {
  width: 60px; height: 3px;
  background: ${palette.accent}; margin-bottom: 32px;
}
h1 {
  font-family: 'Syne', sans-serif;
  font-size: clamp(48px, 9vw, 100px); font-weight: 800;
  color: ${palette.text}; line-height: 0.95;
  letter-spacing: -3px; margin-bottom: 32px;
}
.tagline {
  font-family: 'DM Sans', sans-serif;
  font-size: 18px; font-style: italic; font-weight: 300;
  color: ${palette.sub}; line-height: 1.6; max-width: 500px;
}
.bottom-bar {
  display: flex; justify-content: space-between; align-items: center;
}
.address {
  font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 300;
  color: ${palette.sub}; opacity: 0.5;
}
.cta {
  display: inline-flex; align-items: center; gap: 12px;
  padding: 18px 36px;
  background: ${palette.accent};
  color: ${palette.bg};
  font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
  letter-spacing: 0.5px; text-decoration: none; border-radius: 4px;
}
.bg-text {
  position: absolute; right: -20px; top: 50%;
  transform: translateY(-50%);
  font-family: 'Syne', sans-serif;
  font-size: 320px; font-weight: 800;
  color: ${palette.accent}; opacity: 0.04;
  line-height: 1; pointer-events: none;
  white-space: nowrap;
}
</style>
</head>
<body>
<div class="hero">
  <div class="top-bar">
    <div class="logo">${firstName}</div>
    <div class="badge">${business.category}</div>
  </div>
  <div class="main">
    <div class="accent-line"></div>
    <h1>${business.name}</h1>
    <p class="tagline">${tagline}</p>
  </div>
  <div class="bottom-bar">
    <p class="address">${business.address}</p>
    <a href="#contact" class="cta">Get Started →</a>
  </div>
  <div class="bg-text">${initial}</div>
</div>
</body>
</html>`;
  }

  // minimal layout
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${business.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:ital,wght@0,300;0,400;1,300&display=swap" rel="stylesheet">
<style>
${commonStyles}
.hero {
  min-height: 100vh;
  display: flex; flex-direction: column;
  padding: 80px;
  border-left: 4px solid ${palette.accent};
  position: relative;
}
@media (max-width: 600px) { .hero { padding: 40px 30px; } }
.category {
  font-family: 'DM Sans', sans-serif; font-size: 11px; font-weight: 400;
  letter-spacing: 5px; text-transform: uppercase;
  color: ${palette.accent}; margin-bottom: 60px;
}
h1 {
  font-family: 'Syne', sans-serif;
  font-size: clamp(40px, 7vw, 88px); font-weight: 800;
  color: ${palette.text}; line-height: 1;
  letter-spacing: -2px; margin-bottom: 32px;
  max-width: 700px;
}
.divider {
  width: 100%; max-width: 600px;
  height: 1px; background: ${palette.text}20; margin-bottom: 32px;
}
.tagline {
  font-family: 'DM Sans', sans-serif; font-size: 20px; font-weight: 300;
  color: ${palette.sub}; line-height: 1.6; max-width: 540px;
}
.bottom {
  margin-top: auto; padding-top: 80px;
  display: flex; align-items: center; gap: 40px;
  flex-wrap: wrap;
}
.cta {
  font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
  letter-spacing: 1px; text-transform: uppercase;
  color: ${palette.accent}; text-decoration: none;
  border-bottom: 2px solid ${palette.accent}; padding-bottom: 4px;
}
.meta {
  font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 300;
  color: ${palette.sub}; opacity: 0.4; letter-spacing: 1px;
}
</style>
</head>
<body>
<div class="hero">
  <p class="category">${business.category}</p>
  <h1>${business.name}</h1>
  <div class="divider"></div>
  <p class="tagline">${tagline}</p>
  <div class="bottom">
    <a href="#contact" class="cta">Contact Us →</a>
    <span class="meta">${business.address}</span>
  </div>
</div>
</body>
</html>`;
}

export function generateEmailBody(business, senderName = 'Your Name') {
  return {
    subject: `Quick idea for ${business.name} — a website could change everything`,
    body: `Hi ${business.name} team,

My name is ${senderName}, and I came across your business while searching for ${business.category.toLowerCase()} services in the area. I was really impressed — but I noticed you don't currently have a website.

I put together a quick mockup of what a homepage for ${business.name} could look like. It took me about 10 minutes to build, and I think it could help you:

  • Show up on Google when customers search for what you offer
  • Let people find your hours, location, and contact info instantly
  • Make a strong first impression before customers even walk through the door

I'd love to share the mockup with you — no strings attached. If you like it and want to turn it into a real site, I offer affordable packages starting at a flat rate.

Would you have 15 minutes for a quick call this week?

Best,
${senderName}

P.S. — I only reach out to businesses I genuinely think I can help. Your business stood out.`,
  };
}
