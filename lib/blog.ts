import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'
import gfm from 'remark-gfm'

const postsDirectory = path.join(process.cwd(), 'content/blog')

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function nodeText(node: any): string {
  if (typeof node.value === 'string') return node.value
  return (node.children || []).map(nodeText).join('')
}

// Gives every heading an id so links like /blog/post#statistics land on the section.
// The plugin's "Learn more" links depend on these, so a heading can pin its id with a
// trailing {#id}; otherwise the id is a slug of the heading text.
function headingIds() {
  return (tree: any) => {
    const walk = (node: any) => {
      if (node.type === 'heading') {
        const last = node.children[node.children.length - 1]
        let id = ''
        if (last && last.type === 'text') {
          const match = last.value.match(/\s*\{#([a-z0-9-]+)\}\s*$/)
          if (match) {
            id = match[1]
            last.value = last.value.slice(0, match.index)
          }
        }
        if (!id) id = slugify(nodeText(node))
        node.data = node.data || {}
        node.data.hProperties = { ...(node.data.hProperties || {}), id }
      }
      ;(node.children || []).forEach(walk)
    }
    walk(tree)
  }
}

export interface PostMeta {
  slug: string
  title: string
  date: string
  description: string
  readTime?: string
}

export interface Post extends PostMeta {
  content: string
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) return []

  const fileNames = fs.readdirSync(postsDirectory)
  const posts = fileNames
    .filter((f) => f.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)
      return {
        slug,
        title: data.title as string,
        date: data.date as string,
        description: data.description as string,
        readTime: data.readTime as string | undefined,
      }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return posts
}

export async function getPost(slug: string): Promise<Post> {
  const fullPath = path.join(postsDirectory, `${slug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  const processedContent = await remark()
    .use(gfm)
    .use(headingIds)
    .use(html, { sanitize: false })
    .process(content)

  return {
    slug,
    title: data.title as string,
    date: data.date as string,
    description: data.description as string,
    readTime: data.readTime as string | undefined,
    content: processedContent.toString(),
  }
}

export function formatDate(dateStr: string): string {
  // Frontmatter dates parse as UTC midnight; formatting in local time shows the previous day west of UTC.
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
