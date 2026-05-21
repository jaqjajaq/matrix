/// <reference types="node" />
import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join } from 'path'

const CONTENT_ROOT = 'content/subjects'

type Command = 'lesson' | 'index'

function newLesson(dir: string, slug: string) {
    const dirPath = join(CONTENT_ROOT, dir)
    const filePath = join(dirPath, `${slug}.md`)

    if (!existsSync(dirPath)) {
        console.error(`Directory does not exist: ${dirPath}`)
        console.error(`Create it first with: node scripts/content.ts index ${dir}`)
        process.exit(1)
    }

    if (existsSync(filePath)) {
        console.error(`Lesson already exists: ${filePath}`)
        process.exit(1)
    }

    const title = slug
        .split('-')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')

    const template = `---
title: "${title}"
slug: "${dir}/${slug}"
---
 
Content goes here.
`

    writeFileSync(filePath, template)
    console.log(`✓ Created lesson: ${filePath}`)
}

function newIndex(dir: string) {
    const dirPath = join(CONTENT_ROOT, dir)
    const filePath = join(dirPath, 'index.md')

    if (!existsSync(dirPath)) {
        mkdirSync(dirPath, { recursive: true })
        console.log(`✓ Created directory: ${dirPath}`)
    }

    if (existsSync(filePath)) {
        console.error(`Index already exists: ${filePath}`)
        process.exit(1)
    }

    const title = dir
        .split('/')
        .pop()!
        .split('-')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')

    const template = `---
title: "${title}"
slug: "${dir}"
---
`

    writeFileSync(filePath, template)
    console.log(`✓ Created index: ${filePath}`)
}

// CLI
const [command, ...args] = process.argv.slice(2) as [Command, ...string[]]

switch (command) {
    case 'lesson': {
        const [dir, slug] = args
        if (!dir || !slug) {
            console.error('Usage: lesson <dir> <slug>')
            console.error('Example: lesson math/algebra linear-equations')
            process.exit(1)
        }
        newLesson(dir, slug)
        break
    }
    case 'index': {
        const [dir] = args
        if (!dir) {
            console.error('Usage: index <dir>')
            console.error('Example: index math/algebra')
            process.exit(1)
        }
        newIndex(dir)
        break
    }
    default:
        console.error('Unknown command. Available commands: lesson, index')
        process.exit(1)
}