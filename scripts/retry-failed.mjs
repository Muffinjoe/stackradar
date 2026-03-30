import Groq from 'groq-sdk';
import fs from 'fs';
import path from 'path';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const failedTools = [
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
    author: 'Zara Ahmed',
    description: 'An AI-powered learning assistant that generates summaries, notes, flashcards, quizzes, and instant answers from PDFs, videos, and text.',
    keywords: 'mindgrasp coupon codes, mindgrasp discount code, mindgrasp promo code, mindgrasp 20% off',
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
    author: 'Liam Foster',
    description: 'An online platform for creators, coaches, trainers, and experts to sell courses, masterclasses, coaching sessions, and training content.',
    keywords: 'wooskill discount code, wooskill promo code, wooskill coupon, creator economy platform',
  },
];

async function generateArticle(tool) {
  const prompt = `Write an SEO article about ${tool.name} for a tech publication. Product: ${tool.description}. Discount code: ${tool.code} for ${tool.discount} off. Keywords: ${tool.keywords}. Affiliate URL: ${tool.affiliateUrl}.

Return ONLY valid JSON with NO trailing commas. Format:
{"title":"string","subtitle":"string","excerpt":"string","readTime":"X min read","tags":["t1","t2","t3"],"body":[{"type":"text","content":"paragraph"},{"type":"heading","content":"heading"},{"type":"text","content":"paragraph"},{"type":"callout","style":"tip","content":"tip text"},{"type":"cta","buttonText":"CTA","buttonUrl":"${tool.affiliateUrl}","content":"description"},{"type":"heading","content":"heading"},{"type":"text","content":"paragraph"},{"type":"text","content":"paragraph"},{"type":"cta","buttonText":"CTA","buttonUrl":"${tool.affiliateUrl}","content":"description"}]}

Include 12+ body sections. Mention ${tool.code} at least 4 times. Be editorial and SEO-focused. NO markdown wrapping. ONLY JSON.`;

  const response = await groq.chat.completions.create({
    model: 'llama-3.1-8b-instant',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.5,
    max_tokens: 3500,
  });

  const content = response.choices[0].message.content.trim();
  const cleaned = content.replace(/^```json?\n?/i, '').replace(/\n?```$/i, '').trim();

  // Fix common JSON issues
  const fixed = cleaned
    .replace(/,\s*}/g, '}')
    .replace(/,\s*]/g, ']');

  return JSON.parse(fixed);
}

async function main() {
  const existingPath = path.join(process.cwd(), 'src', 'data', 'generated-articles.json');
  const existing = JSON.parse(fs.readFileSync(existingPath, 'utf-8'));

  for (const tool of failedTools) {
    console.log(`Retrying: ${tool.name}`);
    try {
      const article = await generateArticle(tool);
      existing.push({
        id: String(200 + failedTools.indexOf(tool)),
        slug: tool.slug,
        title: article.title,
        subtitle: article.subtitle,
        category: tool.category,
        author: tool.author,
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
      await new Promise(r => setTimeout(r, 1000));
    } catch (err) {
      console.error(`  FAILED again: ${err.message}`);
    }
  }

  fs.writeFileSync(existingPath, JSON.stringify(existing, null, 2));
  console.log(`\nTotal articles: ${existing.length}`);
}

main().catch(console.error);
