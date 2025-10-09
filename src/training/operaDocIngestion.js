import fetch from 'node-fetch';
import * as cheerio from 'cheerio';
import fs from 'fs/promises';
import path from 'path';
import { logger } from '../server/app.js';
import { cfg } from '../config/index.js';

/**
 * OPERA Documentation Ingestion System
 * 
 * Crawls and processes Oracle OPERA user guide documentation
 * to enhance LLM understanding of OPERA workflows and business processes
 */

const OPERA_DOC_BASE_URL = 'https://docs.oracle.com/cd/E53547_01/opera_5_04_03_core_help/';
const OUTPUT_DIR = path.resolve(cfg.rag.corpusDir, 'opera-docs');
const PROGRESS_FILE = path.resolve(OUTPUT_DIR, '_ingestion_progress.json');

/**
 * Main ingestion orchestrator
 */
export async function ingestOperaDocumentation(options = {}) {
  const {
    maxPages = 500,           // Limit to prevent infinite crawling
    maxDepth = 5,             // Maximum link depth
    delayMs = 1000,           // Delay between requests (be respectful)
    resumeFromProgress = true // Resume from last checkpoint
  } = options;

  try {
    logger.info('🚀 Starting OPERA documentation ingestion...');
    
    // Create output directory
    await fs.mkdir(OUTPUT_DIR, { recursive: true });

    // Load or initialize progress
    let progress;
    if (resumeFromProgress) {
      progress = await loadProgress();
      if (!progress) {
        logger.info('No existing progress found, starting fresh ingestion');
        progress = initializeProgress();
      } else {
        logger.info('Resuming from previous progress:', {
          visitedUrls: progress.visitedUrls?.length || 0,
          queueSize: progress.queue?.length || 0
        });
      }
    } else {
      logger.info('Starting fresh ingestion (ignoring previous progress)');
      progress = initializeProgress();
    }

    // Start crawling from index
    const crawler = new OperaDocCrawler({
      baseUrl: OPERA_DOC_BASE_URL,
      maxPages,
      maxDepth,
      delayMs,
      progress
    });

    await crawler.crawl();

    // Generate enhanced corpus from crawled documentation
    await generateEnhancedCorpus(crawler.pages);

    logger.info('✅ OPERA documentation ingestion complete!');
    logger.info(`📊 Statistics:`, {
      totalPages: crawler.pages.size,
      totalSections: crawler.sections.length,
      totalWorkflows: crawler.workflows.length,
      totalConcepts: crawler.concepts.length
    });

    return {
      success: true,
      stats: {
        pages: crawler.pages.size,
        sections: crawler.sections.length,
        workflows: crawler.workflows.length,
        concepts: crawler.concepts.length
      }
    };

  } catch (error) {
    logger.error('❌ Error ingesting OPERA documentation:', error);
    throw error;
  }
}

/**
 * OPERA Documentation Crawler
 */
class OperaDocCrawler {
  constructor(options) {
    this.baseUrl = options.baseUrl;
    this.maxPages = options.maxPages;
    this.maxDepth = options.maxDepth;
    this.delayMs = options.delayMs;
    this.progress = options.progress;

    this.pages = new Map(); // URL -> Page content
    this.sections = [];     // Extracted sections
    this.workflows = [];    // Identified workflows
    this.concepts = [];     // Business concepts
    this.visited = new Set(this.progress.visitedUrls || []);
    this.queue = [...(this.progress.queue || [{ url: 'index.htm', depth: 0 }])];
  }

  async crawl() {
    while (this.queue.length > 0 && this.pages.size < this.maxPages) {
      const { url, depth } = this.queue.shift();

      if (this.visited.has(url) || depth > this.maxDepth) {
        continue;
      }

      try {
        logger.info(`📄 Crawling [${this.pages.size + 1}/${this.maxPages}]: ${url}`);
        
        const pageData = await this.fetchAndParsePage(url);
        
        if (pageData) {
          this.pages.set(url, pageData);
          this.visited.add(url);

          // Extract structured information
          this.extractSections(pageData);
          this.extractWorkflows(pageData);
          this.extractConcepts(pageData);

          // Find and queue new links
          if (depth < this.maxDepth) {
            const links = this.extractLinks(pageData.html, url);
            links.forEach(link => {
              if (!this.visited.has(link)) {
                this.queue.push({ url: link, depth: depth + 1 });
              }
            });
          }

          // Save progress periodically
          if (this.pages.size % 10 === 0) {
            await this.saveProgress();
          }
        }

        // Respectful delay
        await this.delay(this.delayMs);

      } catch (error) {
        logger.error(`Error crawling ${url}:`, error.message);
        // Continue with next page
      }
    }

    await this.saveProgress();
  }

  async fetchAndParsePage(url) {
    const fullUrl = url.startsWith('http') ? url : `${this.baseUrl}${url}`;
    
    try {
      logger.debug(`Fetching: ${fullUrl}`);
      
      const response = await fetch(fullUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        },
        timeout: 10000
      });

      if (!response.ok) {
        logger.warn(`HTTP ${response.status} for ${fullUrl}`);
        throw new Error(`HTTP ${response.status}`);
      }

      const html = await response.text();
      
      if (!html || html.length < 100) {
        logger.warn(`Empty or very small response from ${fullUrl}`);
        return null;
      }
      
      logger.debug(`Fetched ${html.length} bytes from ${fullUrl}`);
      
      const $ = cheerio.load(html);

      // Extract page metadata
      const title = $('title').text().trim() || 
                    $('h1').first().text().trim() || 
                    'Untitled';

      // Extract main content (skip navigation, headers, footers)
      const mainContent = this.extractMainContent($);

      // Extract headings for structure
      const headings = [];
      $('h1, h2, h3, h4').each((i, elem) => {
        headings.push({
          level: parseInt(elem.name.substring(1)),
          text: $(elem).text().trim()
        });
      });

      return {
        url,
        title,
        html,
        content: mainContent,
        headings,
        timestamp: new Date().toISOString()
      };

    } catch (error) {
      logger.error(`Failed to fetch ${fullUrl}:`, error.message);
      return null;
    }
  }

  extractMainContent($) {
    // Try to find main content area (common patterns in Oracle docs)
    const contentSelectors = [
      '#content',
      '.content',
      'main',
      'article',
      '[role="main"]',
      'body' // Fallback
    ];

    for (const selector of contentSelectors) {
      const content = $(selector);
      if (content.length > 0) {
        // Remove scripts, styles, navigation
        content.find('script, style, nav, .navigation, .breadcrumb').remove();
        return content.text().trim();
      }
    }

    return $('body').text().trim();
  }

  extractLinks(html, currentUrl) {
    const $ = cheerio.load(html);
    const links = new Set();

    $('a[href]').each((i, elem) => {
      let href = $(elem).attr('href');
      
      // Skip external links, anchors, and non-HTML files
      if (!href || href.startsWith('#') || href.startsWith('http') || 
          href.startsWith('mailto:') || href.startsWith('javascript:')) {
        return;
      }

      // Normalize relative URLs
      if (!href.startsWith('/')) {
        const currentDir = currentUrl.substring(0, currentUrl.lastIndexOf('/') + 1);
        href = currentDir + href;
      }

      // Only HTML files
      if (href.endsWith('.htm') || href.endsWith('.html')) {
        links.add(href);
      }
    });

    return Array.from(links);
  }

  extractSections(pageData) {
    // Extract logical sections from page
    const sections = [];
    let currentSection = null;

    for (const heading of pageData.headings) {
      if (heading.level === 1 || heading.level === 2) {
        if (currentSection) {
          sections.push(currentSection);
        }
        currentSection = {
          title: heading.text,
          level: heading.level,
          url: pageData.url,
          content: []
        };
      } else if (currentSection) {
        currentSection.content.push(heading.text);
      }
    }

    if (currentSection) {
      sections.push(currentSection);
    }

    this.sections.push(...sections);
  }

  extractWorkflows(pageData) {
    // Identify workflow/procedure patterns
    const workflowKeywords = [
      'procedure', 'steps', 'how to', 'process', 'workflow',
      'to create', 'to add', 'to update', 'to delete', 'to search'
    ];

    const content = pageData.content.toLowerCase();
    const title = pageData.title.toLowerCase();

    for (const keyword of workflowKeywords) {
      if (title.includes(keyword) || content.includes(keyword)) {
        this.workflows.push({
          title: pageData.title,
          url: pageData.url,
          type: keyword,
          content: pageData.content.substring(0, 1000) // First 1000 chars
        });
        break;
      }
    }
  }

  extractConcepts(pageData) {
    // Extract OPERA business concepts
    const conceptKeywords = [
      'reservation', 'guest', 'room', 'rate', 'folio', 'payment',
      'housekeeping', 'check-in', 'check-out', 'booking', 'availability',
      'profile', 'block', 'group', 'package', 'revenue', 'occupancy'
    ];

    const content = pageData.content.toLowerCase();
    const title = pageData.title.toLowerCase();

    for (const keyword of conceptKeywords) {
      if (title.includes(keyword)) {
        this.concepts.push({
          concept: keyword,
          title: pageData.title,
          url: pageData.url,
          context: this.extractContextAround(content, keyword, 200)
        });
      }
    }
  }

  extractContextAround(text, keyword, chars = 200) {
    const index = text.toLowerCase().indexOf(keyword);
    if (index === -1) return '';

    const start = Math.max(0, index - chars);
    const end = Math.min(text.length, index + keyword.length + chars);
    
    return text.substring(start, end).trim();
  }

  async saveProgress() {
    const progress = {
      visitedUrls: Array.from(this.visited),
      queue: this.queue,
      totalPages: this.pages.size,
      lastUpdated: new Date().toISOString()
    };

    await fs.writeFile(PROGRESS_FILE, JSON.stringify(progress, null, 2));
    logger.debug(`💾 Progress saved: ${this.pages.size} pages`);
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

/**
 * Generate enhanced corpus from crawled documentation
 */
async function generateEnhancedCorpus(pages) {
  logger.info('📝 Generating enhanced corpus from documentation...');

  // Group pages by topic
  const topicGroups = groupPagesByTopic(pages);

  for (const [topic, topicPages] of Object.entries(topicGroups)) {
    const markdown = generateTopicMarkdown(topic, topicPages);
    const filename = `OPERA_DOC_${topic.toUpperCase().replace(/\s+/g, '_')}.md`;
    const filepath = path.join(OUTPUT_DIR, filename);

    await fs.writeFile(filepath, markdown);
    logger.info(`✅ Generated: ${filename}`);
  }
}

/**
 * Group pages by topic/module
 */
function groupPagesByTopic(pages) {
  const groups = {
    'Reservations': [],
    'Front_Office': [],
    'Housekeeping': [],
    'Revenue_Management': [],
    'Reports': [],
    'Configuration': [],
    'General': []
  };

  for (const [url, page] of pages) {
    const title = page.title.toLowerCase();
    
    if (title.includes('reservation') || title.includes('booking')) {
      groups['Reservations'].push(page);
    } else if (title.includes('front office') || title.includes('check-in') || title.includes('check-out')) {
      groups['Front_Office'].push(page);
    } else if (title.includes('housekeeping') || title.includes('room status')) {
      groups['Housekeeping'].push(page);
    } else if (title.includes('revenue') || title.includes('rate') || title.includes('yield')) {
      groups['Revenue_Management'].push(page);
    } else if (title.includes('report')) {
      groups['Reports'].push(page);
    } else if (title.includes('config') || title.includes('setup') || title.includes('admin')) {
      groups['Configuration'].push(page);
    } else {
      groups['General'].push(page);
    }
  }

  return groups;
}

/**
 * Generate markdown for a topic group
 */
function generateTopicMarkdown(topic, pages) {
  const lines = [];
  
  lines.push(`# OPERA User Guide - ${topic.replace(/_/g, ' ')}`);
  lines.push('');
  lines.push(`> **Source**: Oracle OPERA 5.04.03 Core Help Documentation`);
  lines.push(`> **Generated**: ${new Date().toISOString()}`);
  lines.push(`> **Pages**: ${pages.length}`);
  lines.push('');
  lines.push('---');
  lines.push('');

  for (const page of pages) {
    lines.push(`## ${page.title}`);
    lines.push('');
    lines.push(`**Source**: [${page.url}](${OPERA_DOC_BASE_URL}${page.url})`);
    lines.push('');

    // Add headings as table of contents
    if (page.headings && page.headings.length > 0) {
      lines.push('### Topics Covered:');
      page.headings.forEach(h => {
        const indent = '  '.repeat(h.level - 1);
        lines.push(`${indent}- ${h.text}`);
      });
      lines.push('');
    }

    // Add content (truncated for corpus)
    const content = page.content.substring(0, 2000);
    lines.push('### Content:');
    lines.push('');
    lines.push(content);
    
    if (page.content.length > 2000) {
      lines.push('');
      lines.push('*(Content truncated for corpus. See source for full documentation.)*');
    }

    lines.push('');
    lines.push('---');
    lines.push('');
  }

  return lines.join('\n');
}

/**
 * Load ingestion progress
 */
async function loadProgress() {
  try {
    const data = await fs.readFile(PROGRESS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return null; // Return null if no progress file exists
  }
}

/**
 * Initialize progress tracking
 */
function initializeProgress() {
  return {
    visitedUrls: [],
    queue: [{ url: 'index.htm', depth: 0 }],
    totalPages: 0,
    lastUpdated: new Date().toISOString()
  };
}

/**
 * Get ingestion status
 */
export async function getIngestionStatus() {
  try {
    const progress = await loadProgress();
    
    // If no progress file exists, ingestion has never been run
    if (!progress) {
      return {
        inProgress: false,
        totalPages: 0,
        visitedUrls: 0,
        queueSize: 0,
        generatedDocs: 0,
        lastUpdated: null,
        neverRun: true
      };
    }

    // Check if directory exists and count files
    let docFiles = [];
    try {
      const files = await fs.readdir(OUTPUT_DIR);
      docFiles = files.filter(f => f.endsWith('.md'));
    } catch (error) {
      // Directory doesn't exist yet
      docFiles = [];
    }

    return {
      inProgress: progress.queue && progress.queue.length > 0,
      totalPages: progress.totalPages || 0,
      visitedUrls: progress.visitedUrls ? progress.visitedUrls.length : 0,
      queueSize: progress.queue ? progress.queue.length : 0,
      generatedDocs: docFiles.length,
      lastUpdated: progress.lastUpdated
    };
  } catch (error) {
    return {
      inProgress: false,
      totalPages: 0,
      visitedUrls: 0,
      queueSize: 0,
      generatedDocs: 0,
      error: error.message
    };
  }
}

export default {
  ingestOperaDocumentation,
  getIngestionStatus
};
