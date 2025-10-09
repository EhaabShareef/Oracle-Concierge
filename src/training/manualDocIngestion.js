import fs from 'fs/promises';
import path from 'path';
import { logger } from '../server/app.js';
import { cfg } from '../config/index.js';

/**
 * Manual Documentation Ingestion System
 * 
 * Since the OPERA documentation site uses frames and is difficult to crawl,
 * this system allows manual ingestion of documentation content.
 * 
 * You can:
 * 1. Copy/paste documentation text into files
 * 2. Upload PDF/HTML files
 * 3. Provide structured documentation data
 */

const OUTPUT_DIR = path.resolve(cfg.rag.corpusDir, 'opera-docs');
const INPUT_DIR = path.resolve('data/opera-docs-input');

/**
 * Ingest documentation from text files
 */
export async function ingestFromTextFiles() {
  try {
    logger.info('📚 Starting manual documentation ingestion from text files...');
    
    // Create directories
    await fs.mkdir(INPUT_DIR, { recursive: true });
    await fs.mkdir(OUTPUT_DIR, { recursive: true });

    // Read all .txt and .md files from input directory
    const files = await fs.readdir(INPUT_DIR);
    const docFiles = files.filter(f => f.endsWith('.txt') || f.endsWith('.md'));

    if (docFiles.length === 0) {
      logger.warn('No documentation files found in data/opera-docs-input/');
      logger.info('Please add .txt or .md files with OPERA documentation content');
      return {
        success: false,
        message: 'No input files found',
        instructions: 'Add documentation files to data/opera-docs-input/ directory'
      };
    }

    logger.info(`Found ${docFiles.length} documentation files to process`);

    const processedDocs = [];

    for (const file of docFiles) {
      const filePath = path.join(INPUT_DIR, file);
      const content = await fs.readFile(filePath, 'utf-8');
      
      // Extract topic from filename
      const topic = extractTopicFromFilename(file);
      
      // Process and enhance the content
      const enhancedDoc = enhanceDocumentation(topic, content, file);
      
      // Save to corpus
      const outputFile = `OPERA_DOC_${topic.toUpperCase().replace(/\s+/g, '_')}.md`;
      const outputPath = path.join(OUTPUT_DIR, outputFile);
      
      await fs.writeFile(outputPath, enhancedDoc);
      
      processedDocs.push({
        inputFile: file,
        outputFile,
        topic,
        size: content.length
      });
      
      logger.info(`✅ Processed: ${file} → ${outputFile}`);
    }

    logger.info('✅ Manual documentation ingestion complete!');
    
    return {
      success: true,
      processedDocs,
      totalFiles: docFiles.length,
      totalSize: processedDocs.reduce((sum, doc) => sum + doc.size, 0)
    };

  } catch (error) {
    logger.error('❌ Error in manual documentation ingestion:', error);
    throw error;
  }
}

/**
 * Extract topic from filename
 */
function extractTopicFromFilename(filename) {
  const name = filename.replace(/\.(txt|md)$/i, '');
  
  // Common OPERA topics
  const topicMap = {
    'reservation': 'Reservations',
    'booking': 'Reservations',
    'front-office': 'Front_Office',
    'frontoffice': 'Front_Office',
    'checkin': 'Front_Office',
    'checkout': 'Front_Office',
    'housekeeping': 'Housekeeping',
    'hk': 'Housekeeping',
    'room': 'Housekeeping',
    'revenue': 'Revenue_Management',
    'rate': 'Revenue_Management',
    'yield': 'Revenue_Management',
    'report': 'Reports',
    'config': 'Configuration',
    'setup': 'Configuration',
    'admin': 'Configuration'
  };

  const nameLower = name.toLowerCase();
  
  for (const [keyword, topic] of Object.entries(topicMap)) {
    if (nameLower.includes(keyword)) {
      return topic;
    }
  }

  return 'General';
}

/**
 * Enhance documentation content
 */
function enhanceDocumentation(topic, content, sourceFile) {
  const lines = [];
  
  lines.push(`# OPERA User Guide - ${topic.replace(/_/g, ' ')}`);
  lines.push('');
  lines.push(`> **Source**: Manual ingestion from ${sourceFile}`);
  lines.push(`> **Generated**: ${new Date().toISOString()}`);
  lines.push(`> **Topic**: ${topic}`);
  lines.push('');
  lines.push('---');
  lines.push('');
  
  // Extract sections if content has headings
  const sections = extractSections(content);
  
  if (sections.length > 0) {
    lines.push('## Table of Contents');
    lines.push('');
    sections.forEach((section, index) => {
      lines.push(`${index + 1}. ${section.title}`);
    });
    lines.push('');
    lines.push('---');
    lines.push('');
    
    // Add each section
    sections.forEach(section => {
      lines.push(`## ${section.title}`);
      lines.push('');
      lines.push(section.content);
      lines.push('');
      lines.push('---');
      lines.push('');
    });
  } else {
    // No sections found, add content as-is
    lines.push('## Content');
    lines.push('');
    lines.push(content);
    lines.push('');
  }

  return lines.join('\n');
}

/**
 * Extract sections from content based on markdown headings
 */
function extractSections(content) {
  const sections = [];
  const lines = content.split('\n');
  let currentSection = null;

  for (const line of lines) {
    // Check for markdown headings (# or ##)
    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
    
    if (headingMatch) {
      // Save previous section
      if (currentSection) {
        sections.push(currentSection);
      }
      
      // Start new section
      currentSection = {
        level: headingMatch[1].length,
        title: headingMatch[2].trim(),
        content: []
      };
    } else if (currentSection) {
      currentSection.content.push(line);
    }
  }

  // Add last section
  if (currentSection) {
    currentSection.content = currentSection.content.join('\n').trim();
    sections.push(currentSection);
  }

  return sections;
}

/**
 * Create sample documentation template
 */
export async function createSampleTemplate() {
  try {
    await fs.mkdir(INPUT_DIR, { recursive: true });

    const sampleContent = `# OPERA Reservation Management

## Overview
The OPERA Reservation module manages all aspects of guest reservations, from initial booking through check-out.

## Creating a New Reservation

### Steps:
1. Navigate to Reservations > New Reservation
2. Enter guest information:
   - Guest name (required)
   - Contact details (phone, email)
   - Address information
3. Select arrival and departure dates
4. Choose room type and rate code
5. Add special requests or preferences
6. Confirm and save reservation

### Key Fields:
- **Confirmation Number**: Unique identifier for the reservation
- **Guest Name**: Primary guest on the reservation
- **Arrival Date**: Check-in date
- **Departure Date**: Check-out date
- **Room Type**: Type of accommodation
- **Rate Code**: Pricing structure applied
- **Market Code**: Market segment classification
- **Source Code**: Booking source

## Modifying a Reservation

### Steps:
1. Search for the reservation using confirmation number or guest name
2. Open the reservation details
3. Make necessary changes (dates, room type, rate, etc.)
4. Save changes
5. System automatically recalculates charges if dates or rates change

## Cancelling a Reservation

### Steps:
1. Open the reservation
2. Select Cancel Reservation
3. Choose cancellation reason
4. Apply cancellation policy (if applicable)
5. Process any cancellation fees
6. Confirm cancellation

### Important Notes:
- Check cancellation policy before processing
- Cancellation fees may apply based on policy
- Cancelled reservations can be reinstated if needed

## Common Scenarios

### Walk-in Guests
1. Create new reservation with today's arrival date
2. Assign available room immediately
3. Process payment or guarantee
4. Complete check-in process

### Group Reservations
1. Create room block for the group
2. Link individual reservations to the block
3. Manage group rooming list
4. Apply group rates and policies

## Best Practices
- Always verify guest contact information
- Confirm special requests are noted
- Check rate code and market code accuracy
- Review cancellation policy with guest
- Document any special arrangements

## Related Tables
- RESERVATION_NAME: Main reservation data
- NAME: Guest profile information
- RESERVATION_DAILY_ELEMENTS: Daily charges
- RESERVATION_STAT_DAILY: Statistical tracking`;

    const samplePath = path.join(INPUT_DIR, 'sample-reservations.txt');
    await fs.writeFile(samplePath, sampleContent);

    logger.info('✅ Created sample documentation template:', samplePath);
    
    return {
      success: true,
      sampleFile: samplePath,
      message: 'Sample template created. Edit this file or add your own documentation files.'
    };

  } catch (error) {
    logger.error('Error creating sample template:', error);
    throw error;
  }
}

/**
 * Get manual ingestion status
 */
export async function getManualIngestionStatus() {
  try {
    // Check input directory
    let inputFiles = [];
    try {
      const files = await fs.readdir(INPUT_DIR);
      inputFiles = files.filter(f => f.endsWith('.txt') || f.endsWith('.md'));
    } catch (error) {
      inputFiles = [];
    }

    // Check output directory
    let outputFiles = [];
    try {
      const files = await fs.readdir(OUTPUT_DIR);
      outputFiles = files.filter(f => f.endsWith('.md') && !f.startsWith('_'));
    } catch (error) {
      outputFiles = [];
    }

    return {
      inputFiles: inputFiles.length,
      outputFiles: outputFiles.length,
      inputDir: INPUT_DIR,
      outputDir: OUTPUT_DIR,
      ready: inputFiles.length > 0
    };

  } catch (error) {
    logger.error('Error getting manual ingestion status:', error);
    return {
      inputFiles: 0,
      outputFiles: 0,
      error: error.message
    };
  }
}

export default {
  ingestFromTextFiles,
  createSampleTemplate,
  getManualIngestionStatus
};
