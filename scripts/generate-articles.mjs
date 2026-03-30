import puppeteer from 'puppeteer';
import Groq from 'groq-sdk';
import fs from 'fs';
import path from 'path';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const AUTHORS = [
  'Priya Sharma', 'Marcus Chen', 'Elena Vasquez', 'Tom Hargreaves',
  'Ava Okafor', 'Daniel Park', 'Sophie Laurent', 'James Okonkwo',
  'Mia Rodriguez', 'Liam Foster', 'Zara Ahmed', 'Ryan Kowalski',
  'Nina Petrov', 'Alex Brennan', 'Isla Campbell', 'Sam Nakamura',
  'Freya Lindgren'
];

const tools = [
  {
    id: 'jibreel-app',
    name: 'Jibreel',
    slug: 'jibreel-app-discount-code',
    website: 'https://jibreel.app',
    affiliateUrl: 'https://jibreel.app/?via=ibrahim',
    code: '20OFFCODE',
    discount: '20%',
    expiry: '31 December 2026',
    category: 'reviews',
    description: 'A modern Islamic learning app designed to help Muslims learn essential Fard Ayn knowledge through simple, interactive lessons.',
    keywords: 'jibreel discount code, jibreel promo code, jibreel app coupon, islamic learning app discount',
  },
  {
    id: 'growth-terminal',
    name: 'Growth Terminal',
    slug: 'growth-terminal-discount-code',
    website: 'https://growthterminal.ai',
    affiliateUrl: 'https://growthterminal.ai/?via=emailgum',
    code: 'EMAILGUM',
    discount: '30%',
    expiry: 'Limited time',
    category: 'marketing-tools',
    description: 'An AI-powered organic growth platform for creating content, finding conversations, and automating outreach on X (Twitter) and LinkedIn.',
    keywords: 'growth terminal discount code, growth terminal promo code, growth terminal coupon, AI growth tool for X, LinkedIn automation tool',
  },
  {
    id: 'filmspark',
    name: 'FilmSpark',
    slug: 'filmspark-discount-code',
    website: 'https://www.filmspark.ai',
    affiliateUrl: 'https://www.filmspark.ai/?via=film',
    code: 'FILM',
    discount: '5%',
    expiry: 'Ongoing',
    category: 'ai-tools',
    description: 'An AI-powered filmmaking platform designed to help creators generate scripts, plan scenes, and streamline production workflows.',
    keywords: 'filmspark discount code, filmspark promo code, filmspark ai discount, filmspark coupon code',
  },
  {
    id: 'spybox',
    name: 'Spybox.io',
    slug: 'spybox-discount-code',
    website: 'https://spybox.io',
    affiliateUrl: 'https://spybox.io/?via=10OFFCODE',
    code: '10OFFCODE',
    discount: '10%',
    expiry: 'No expiry',
    category: 'marketing-tools',
    description: 'Access to 40+ premium e-commerce, AI, SEO, ad spy, and marketing tools under one dashboard.',
    keywords: 'spybox discount code, spybox promo code, spybox coupon, spybox.io discount',
  },
  {
    id: 'yapper',
    name: 'Yapper.so',
    slug: 'yapper-discount-code',
    website: 'https://yapper.so',
    affiliateUrl: 'https://yapper.so/?via=super',
    code: 'SUPER',
    discount: '10%',
    expiry: 'No expiry',
    category: 'ai-tools',
    description: 'AI-powered video and content creation platform for creators, marketers, and businesses.',
    keywords: 'yapper discount code, yapper promo code, yapper coupon, yapper.so discount',
  },
  {
    id: 'tradersutopia',
    name: 'TradersUtopia',
    slug: 'tradersutopia-discount-code',
    website: 'https://tradersutopia.com',
    affiliateUrl: 'https://tradersutopia.com/pricing?via=moneyoff',
    code: 'UTOPIA',
    discount: '100% off first payment',
    expiry: 'Not specified',
    category: 'business-software',
    description: 'A trading education and signals platform offering market analysis, trade alerts, and community access.',
    keywords: 'tradersutopia discount code, tradersutopia coupon code, tradersutopia promo code, trading signals discount',
  },
  {
    id: 'mindgrasp',
    name: 'MindGrasp AI',
    slug: 'mindgrasp-ai-discount-code',
    website: 'https://mindgrasp.ai',
    affiliateUrl: 'https://mindgrasp.ai/?via=mind20',
    code: 'MIND20',
    discount: '20%',
    expiry: 'Active — no end date',
    category: 'ai-tools',
    description: 'An AI-powered learning assistant that generates summaries, notes, flashcards, quizzes, and instant answers from PDFs, videos, and text.',
    keywords: 'mindgrasp coupon codes, mindgrasp discount code, mindgrasp promo code, mindgrasp 20% off, mindgrasp AI deal',
  },
  {
    id: 'podspy',
    name: 'PodSpy',
    slug: 'podspy-discount-code',
    website: 'https://www.podspy.io',
    affiliateUrl: 'https://www.podspy.io/?via=10OFFCODE',
    code: '10OFFCODE',
    discount: '10%',
    expiry: 'No expiry',
    category: 'marketing-tools',
    description: 'Podcast analytics and intelligence tool for marketers and creators.',
    keywords: 'podspy discount code, podspy promo code, podspy coupon, podspy.io discount',
  },
  {
    id: 'propsedge',
    name: 'Propsedge',
    slug: 'propsedge-discount-code',
    website: 'https://www.propsedge.io',
    affiliateUrl: 'https://www.propsedge.io/?via=TRADEUP',
    code: 'TRADEUP',
    discount: '20%',
    expiry: 'No expiry',
    category: 'business-software',
    description: 'Prop trading tools and resources for traders looking to pass prop firm challenges.',
    keywords: 'propsedge coupon codes, propsedge discount code, propsedge promo code, propsedge 20% off',
  },
  {
    id: 'wooskill',
    name: 'Wooskill',
    slug: 'wooskill-discount-code',
    website: 'https://www.wooskill.com',
    affiliateUrl: 'https://www.wooskill.com/creators/toutes-les-fonctionnalites?via=TS15',
    code: 'TS15',
    discount: '20% off for 6 months',
    expiry: 'Ongoing',
    category: 'side-hustle-tools',
    description: 'An online platform for creators, coaches, trainers, and experts to sell courses, masterclasses, coaching sessions, and training content.',
    keywords: 'wooskill discount code, wooskill promo code, wooskill coupon, creator economy platform',
  },
  {
    id: 'gocollect',
    name: 'GoCollect',
    slug: 'gocollect-discount-code',
    website: 'https://gocollect.com',
    affiliateUrl: 'https://gocollect.com/?via=9OFFCODE',
    code: '9OFFCODE',
    discount: '$9 off',
    expiry: 'No expiry',
    category: 'business-software',
    description: 'An online price guide and analytics platform for collectors of comics and graded collectibles with real-time fair market values.',
    keywords: 'gocollect discount code, gocollect promo code, gocollect coupon, collectibles price guide',
  },
  {
    id: 'upside-tools',
    name: 'Upside.tools',
    slug: 'upside-tools-discount-code',
    website: 'https://upside.tools',
    affiliateUrl: 'https://upside.tools/?via=25OFFCODE',
    code: '25OFFCODE',
    discount: '25%',
    expiry: 'Not specified',
    category: 'business-software',
    description: 'A data-driven sports betting analytics platform that scans 30+ sportsbooks and surfaces profitable +EV opportunities and strategy tools.',
    keywords: 'upside tools discount code, sports betting tools, EV betting analytics, sportsbook scanner',
  },
  {
    id: 'chatwoot',
    name: 'Chatwoot',
    slug: 'chatwoot-discount-code',
    website: 'https://www.chatwoot.com',
    affiliateUrl: 'https://www.chatwoot.com/?via=5OFFCODE',
    code: '5OFFCODE',
    discount: '5%',
    expiry: 'Not specified',
    category: 'business-software',
    description: 'An open-source customer engagement and support platform managing live chat, email, social media, WhatsApp, and SMS in one unified inbox.',
    keywords: 'chatwoot discount code, chatwoot promo code, customer support software, omnichannel support',
  },
  {
    id: 'infinite-uploads',
    name: 'Infinite Uploads',
    slug: 'infinite-uploads-discount-code',
    website: 'https://infiniteuploads.com',
    affiliateUrl: 'https://infiniteuploads.com/?via=10OFFCODE',
    code: '10OFFCODE',
    discount: '10%',
    expiry: 'End of 2026',
    category: 'business-software',
    description: 'A service that automatically stores, optimizes, and delivers WordPress media via cloud storage and a global CDN.',
    keywords: 'infinite uploads discount code, wordpress media offload, wordpress CDN storage, wordpress video hosting',
  },
  {
    id: 'traderscasa',
    name: 'Traderscasa',
    slug: 'traderscasa-discount-code',
    website: 'https://www.traderscasa.com',
    affiliateUrl: 'https://www.traderscasa.com/?via=welcome',
    code: '20OFFCODE',
    discount: '20%',
    expiry: 'Not specified',
    category: 'business-software',
    description: 'A free web-based backtesting platform for forex traders to test strategies, analyze performance, and identify profitable patterns.',
    keywords: 'traderscasa discount code, traderscasa promo code, forex backtesting discount, traderscasa coupon',
  },
  {
    id: 'dante-ai',
    name: 'Dante AI',
    slug: 'dante-ai-discount-code',
    website: 'https://dante-ai.com',
    affiliateUrl: 'https://dante-ai.com/?via=25OFFCODE',
    code: '25OFFCODE',
    discount: '25%',
    expiry: 'Not specified',
    category: 'ai-tools',
    description: 'A no-code platform that lets businesses create custom AI chatbots and voice agents trained on their own data for support, Q&A, and lead gen.',
    keywords: 'dante ai discount code, dante ai promo code, dante ai 25% off, ai chatbot builder discount',
  },
  {
    id: 'youlearn',
    name: 'YouLearn.ai',
    slug: 'youlearn-ai-discount-code',
    website: 'https://app.youlearn.ai',
    affiliateUrl: 'https://app.youlearn.ai/?via=15OFFCODE',
    code: '15OFFCODE',
    discount: '15%',
    expiry: 'Not specified',
    category: 'ai-tools',
    description: 'An AI-powered personalized learning platform that transforms PDFs, videos, and lectures into interactive notes, flashcards, quizzes, and summaries.',
    keywords: 'youlearn ai discount code, youlearn promo code, youlearn coupon, ai learning platform discount',
  },
];

async function takeScreenshot(url, filename) {
  const outPath = path.join(process.cwd(), 'public', 'images', 'tools', filename);
  if (fs.existsSync(outPath)) {
    console.log(`  Screenshot exists: ${filename}`);
    return;
  }

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security'],
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000)); // let animations settle
    await page.screenshot({ path: outPath, type: 'png' });
    console.log(`  Screenshot saved: ${filename}`);
  } catch (err) {
    console.error(`  Screenshot failed for ${url}: ${err.message}`);
    // Create a placeholder
    fs.writeFileSync(outPath, '');
  } finally {
    if (browser) await browser.close();
  }
}

async function generateArticle(tool) {
  const prompt = `You are an SEO-optimized editorial writer for StackRadar, a tech publication covering software tools, AI, and business technology. Write a comprehensive, SEO-heavy review/advertorial article about ${tool.name}.

PRODUCT INFO:
- Name: ${tool.name}
- Website: ${tool.website}
- Description: ${tool.description}
- Discount Code: ${tool.code}
- Discount Amount: ${tool.discount} off
- Target Keywords: ${tool.keywords}

IMPORTANT RULES:
1. The article must be 1200-1800 words worth of content
2. Naturally include the discount code ${tool.code} at least 4-5 times throughout
3. Include the keywords naturally in headings and body text
4. Write in an editorial, intelligent tone — not spammy or overhyped
5. Structure the content as a genuine product review/breakdown
6. Include practical use cases and who the tool is best for
7. End with a strong recommendation and discount CTA

OUTPUT FORMAT - Return ONLY a valid JSON object (no markdown, no code blocks) with this exact structure:
{
  "title": "SEO-optimized title including the discount code and product name",
  "subtitle": "compelling subtitle/dek",
  "excerpt": "2-3 sentence SEO meta description including primary keyword",
  "readTime": "X min read",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "body": [
    {"type": "text", "content": "paragraph of HTML text"},
    {"type": "heading", "content": "H2 heading text"},
    {"type": "text", "content": "more paragraphs"},
    {"type": "callout", "style": "tip", "content": "callout text mentioning discount code"},
    {"type": "cta", "buttonText": "CTA text", "buttonUrl": "${tool.affiliateUrl}", "content": "CTA description mentioning ${tool.code}"},
    {"type": "heading", "content": "another section heading"},
    {"type": "text", "content": "more content"},
    {"type": "cta", "buttonText": "final CTA", "buttonUrl": "${tool.affiliateUrl}", "content": "final CTA description"}
  ]
}

The body array should have 12-18 sections including at least:
- 6-8 text sections with substantial paragraphs
- 4-5 heading sections (SEO keyword-rich H2s)
- 2-3 CTA sections with buttonUrl set to "${tool.affiliateUrl}" and mentioning code ${tool.code}
- 1-2 callout sections (tips mentioning the discount code)
- Make sure to include the affiliate URL ${tool.affiliateUrl} in ALL CTA buttonUrl fields

Write the title to be highly SEO-optimized for the keywords: ${tool.keywords}

CRITICAL: Return ONLY the JSON object. No explanation, no markdown formatting.`;

  const response = await groq.chat.completions.create({
    model: 'llama-3.1-8b-instant',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
    max_tokens: 4000,
  });

  const content = response.choices[0].message.content.trim();

  // Try to parse JSON - handle potential issues
  let parsed;
  try {
    // Remove any markdown code block wrappers
    const cleaned = content.replace(/^```json?\n?/i, '').replace(/\n?```$/i, '').trim();
    parsed = JSON.parse(cleaned);
  } catch (e) {
    console.error(`  JSON parse failed for ${tool.name}, retrying...`);
    // Try extracting JSON from the content
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      parsed = JSON.parse(jsonMatch[0]);
    } else {
      throw new Error(`Could not parse article for ${tool.name}: ${e.message}`);
    }
  }

  return parsed;
}

async function main() {
  console.log('Starting article generation for', tools.length, 'tools...\n');

  // Take screenshots in sequence (puppeteer needs sequential browser launches)
  console.log('=== Taking Screenshots ===');
  for (const tool of tools) {
    console.log(`Screenshotting: ${tool.name} (${tool.website})`);
    await takeScreenshot(tool.website, `${tool.id}.png`);
  }

  // Generate articles
  console.log('\n=== Generating Articles via Groq ===');
  const generatedArticles = [];

  for (let i = 0; i < tools.length; i++) {
    const tool = tools[i];
    console.log(`Writing article ${i + 1}/${tools.length}: ${tool.name}`);

    try {
      const article = await generateArticle(tool);

      generatedArticles.push({
        id: String(100 + i),
        slug: tool.slug,
        title: article.title,
        subtitle: article.subtitle,
        category: tool.category,
        author: AUTHORS[i % AUTHORS.length],
        date: '2026-03-30',
        readTime: article.readTime || '6 min read',
        heroImage: `/images/tools/${tool.id}.png`,
        excerpt: article.excerpt,
        featured: false,
        tags: article.tags || [],
        ctaText: `Try ${tool.name}`,
        ctaUrl: tool.affiliateUrl,
        body: article.body,
        affiliate: {
          url: tool.affiliateUrl,
          code: tool.code,
          discount: tool.discount,
          expiry: tool.expiry,
          productName: tool.name,
        },
      });

      console.log(`  Done: "${article.title}"`);

      // Small delay to avoid rate limits
      await new Promise(r => setTimeout(r, 1000));
    } catch (err) {
      console.error(`  FAILED: ${tool.name} - ${err.message}`);
    }
  }

  // Write output
  const outputPath = path.join(process.cwd(), 'src', 'data', 'generated-articles.json');
  fs.writeFileSync(outputPath, JSON.stringify(generatedArticles, null, 2));
  console.log(`\nWrote ${generatedArticles.length} articles to ${outputPath}`);
}

main().catch(console.error);
