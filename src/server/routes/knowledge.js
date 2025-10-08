import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { cfg } from '../../config/index.js';

const router = express.Router();

/**
 * Get corpus statistics
 */
router.get('/stats', async (req, res) => {
  try {
    const corpusDir = path.resolve(cfg.rag.corpusDir);
    
    let totalDocuments = 0;
    let totalSize = 0;
    let lastModified = null;

    try {
      const files = await fs.readdir(corpusDir);
      const markdownFiles = files.filter(file => file.endsWith('.md'));
      
      totalDocuments = markdownFiles.length;
      
      for (const file of markdownFiles) {
        const filePath = path.join(corpusDir, file);
        const stats = await fs.stat(filePath);
        totalSize += stats.size;
        
        if (!lastModified || stats.mtime > lastModified) {
          lastModified = stats.mtime;
        }
      }
    } catch (error) {
      // Directory doesn't exist or is empty
    }

    res.json({
      totalDocuments,
      totalSize,
      lastUpdated: lastModified,
      corpusDir: cfg.rag.corpusDir,
      enabled: cfg.rag.enabled
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get corpus stats', details: error.message });
  }
});

/**
 * Get list of documents in corpus
 */
router.get('/documents', async (req, res) => {
  try {
    const corpusDir = path.resolve(cfg.rag.corpusDir);
    
    let documents = [];

    try {
      const files = await fs.readdir(corpusDir);
      const markdownFiles = files.filter(file => file.endsWith('.md'));
      
      documents = await Promise.all(
        markdownFiles.map(async (file) => {
          const filePath = path.join(corpusDir, file);
          const stats = await fs.stat(filePath);
          const content = await fs.readFile(filePath, 'utf8');
          
          // Extract schema from filename (e.g., OPERA__TABLE_NAME.md -> OPERA)
          const schema = file.split('__')[0] || 'Unknown';
          
          return {
            id: file.replace('.md', ''),
            title: file.replace('.md', '').replace(/__/g, '.'),
            schema,
            filename: file,
            size: stats.size,
            lastModified: stats.mtime,
            content: content.substring(0, 1000) // First 1000 chars for preview
          };
        })
      );
      
      // Sort by schema, then by title
      documents.sort((a, b) => {
        if (a.schema !== b.schema) {
          return a.schema.localeCompare(b.schema);
        }
        return a.title.localeCompare(b.title);
      });
    } catch (error) {
      // Directory doesn't exist or is empty
    }

    res.json({
      documents,
      total: documents.length,
      corpusDir: cfg.rag.corpusDir
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get documents', details: error.message });
  }
});

/**
 * Get specific document content
 */
router.get('/documents/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const corpusDir = path.resolve(cfg.rag.corpusDir);
    const filename = `${id}.md`;
    const filePath = path.join(corpusDir, filename);
    
    const content = await fs.readFile(filePath, 'utf8');
    const stats = await fs.stat(filePath);
    
    res.json({
      id,
      title: id.replace(/__/g, '.'),
      content,
      size: stats.size,
      lastModified: stats.mtime,
      filename
    });
  } catch (error) {
    if (error.code === 'ENOENT') {
      res.status(404).json({ error: 'Document not found' });
    } else {
      res.status(500).json({ error: 'Failed to get document', details: error.message });
    }
  }
});

export default router;
