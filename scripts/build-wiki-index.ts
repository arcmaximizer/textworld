#!/usr/bin/env bun
import { readdirSync, writeFileSync, readFileSync } from 'fs'

const WIKI_DIR = './public/wiki'
const OUTPUT_FILE = './public/_pages.json'

function cleanMarkdown(md: string): string {
  let text = md
  
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  
  text = text.replace(/[#*_`~]/g, ' ')
  
  text = text.replace(/\[([^\]]+)\]/g, '$1')
  
  text = text.replace(/\n+/g, ' ')
  
  text = text.replace(/\s+/g, ' ')
  
  return text.trim()
}

function extractFrontmatter(content: string): { title: string; tags: string[]; excerpt: string } {
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return { title: '', tags: [], excerpt: '' }
  const fm = match[1]!
  const body = match[2]!
  return {
    title: fm.match(/title:\s*(.+)/)?.[1]?.trim() ?? '',
    tags: fm.match(/tags:\s*(.+)/)?.[1]?.split(',').map(t => t.trim()) ?? [],
    excerpt: cleanMarkdown(body).slice(0, 120),
  }
}

function build() {
  console.log('Building wiki index...')
  
  const files = readdirSync(WIKI_DIR).filter(f => f.endsWith('.md'))
  const pages = files.map(f => {
    const slug = f.replace('.md', '')
    const content = readFileSync(`${WIKI_DIR}/${f}`, 'utf-8')
    const { title, tags, excerpt } = extractFrontmatter(content)
    return { slug, title, tags, excerpt }
  })
  
  writeFileSync(OUTPUT_FILE, JSON.stringify({ pages }, null, 2))
  console.log(`Generated ${OUTPUT_FILE} with ${pages.length} page(s)`)
}

build()