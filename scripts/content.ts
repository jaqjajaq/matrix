/// <reference types="node" />
import * as fs from 'fs';
import * as path from 'path';

// ==========================================
// 1. Define the Curriculum Input Object
// ==========================================
interface SubjectStructure {
    [subjectSlug: string]: {
        [topicSlug: string]: string[]; // Array of lesson slugs
    };
}

const curriculum: SubjectStructure = {
    math: {
        arithmetic: [

        ],
        algebra: [
            'algebraic-expressions',
            'laws-of-exponents',
            'coordinate-system',
            'functions',
            'linear-equations',
            'quadratic-equations',
            'radical-expressions',
            'rational-expressions-and-exponents',
            'polynomials',
            'special-products-and-factoring',
            'sequence-and-series',
        ],
        geometry: [
            'angles',
            'circles',
            'triangles-and-trigonometry'
        ]
    },
    science: {
        biology: [
            'cells',
            'genetics'
        ],
        chemistry: [
            'matter',
            'stoichiometry'
        ]
    }
};

// ==========================================
// 2. Configuration & Default Templates
// ==========================================
const CONTENT_BASE_DIR = path.join(process.cwd(), 'content/subjects');

// Helper to turn kebab-case slugs into readable words
function formatTitle(slug: string): string {
    return slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Default layout templates for each file type
const templates = {
    subjectIndex: (slug: string) => `---
title: "${formatTitle(slug)}"
description: "Description"
slug: "${slug}"
---

# ${formatTitle(slug)}
Welcome to the core module overview for ${formatTitle(slug)}. Use the sidebar navigation to explore available topics.
`,

    topicIndex: (subjectSlug: string, topicSlug: string, orderValue: number) => `---
title: "${formatTitle(topicSlug)}"
description: "Description"
slug: "${subjectSlug}/${topicSlug}"
order: ${orderValue}
---

# ${formatTitle(topicSlug)}
This topic covers essential concepts for entrance exam preparation. Review the underlying material and complete the corresponding assessment drills.
`,

    lessonFile: (subjectSlug: string, topicSlug: string, lessonSlug: string, orderValue: number) => `---
title: "${formatTitle(lessonSlug)}"
description: "Description"
slug: "${subjectSlug}/${topicSlug}/${lessonSlug}"
order: ${orderValue}
---

# ${formatTitle(lessonSlug)}

## Core Concepts
Write the structural lesson layout and core educational material here.

## Focus Areas & Tips
* Tip 1: Pay attention to exam constraints.
* Tip 2: Review common edge-case calculations.
`
};

// ==========================================
// 3. Execution Processing Core
// ==========================================
function generateCurriculum(structure: SubjectStructure) {
    console.log('🚀 Starting curriculum directory generation...\n');

    // Enforce base directory presence
    if (!fs.existsSync(CONTENT_BASE_DIR)) {
        fs.mkdirSync(CONTENT_BASE_DIR, { recursive: true });
    }

    // Iterate through Subjects (e.g., math, science)
    Object.keys(structure).forEach((subjectSlug) => {
        const subjectDir = path.join(CONTENT_BASE_DIR, subjectSlug);
        if (!fs.existsSync(subjectDir)) fs.mkdirSync(subjectDir, { recursive: true });

        // Build subject-level index.md if absent
        const subjectIndexPath = path.join(subjectDir, 'index.md');
        if (!fs.existsSync(subjectIndexPath)) {
            fs.writeFileSync(subjectIndexPath, templates.subjectIndex(subjectSlug), 'utf8');
            console.log(`📁 Created Subject: ${subjectSlug} (index.md)`);
        }

        // Iterate through Topics within this Subject (e.g., algebra, geometry)
        let topicOrder = 10; // Follows the 10-20-30 spacing rule for dynamic insertions
        const topicsObj = structure[subjectSlug];

        Object.keys(topicsObj).forEach((topicSlug) => {
            const topicDir = path.join(subjectDir, topicSlug);
            if (!fs.existsSync(topicDir)) fs.mkdirSync(topicDir, { recursive: true });

            // Build topic-level index.md if absent
            const topicIndexPath = path.join(topicDir, 'index.md');
            if (!fs.existsSync(topicIndexPath)) {
                fs.writeFileSync(
                    topicIndexPath,
                    templates.topicIndex(subjectSlug, topicSlug, topicOrder),
                    'utf8'
                );
                console.log(`   📂 Created Topic: ${topicSlug} (order: ${topicOrder})`);
            }

            // Iterate through Lessons within this Topic (e.g., linear-equations)
            let lessonOrder = 10;
            const lessonsList = topicsObj[topicSlug];

            lessonsList.forEach((lessonSlug) => {
                const lessonFileName = `${lessonSlug}.md`;
                const lessonFilePath = path.join(topicDir, lessonFileName);

                // Build individual lesson Markdown files if absent
                if (!fs.existsSync(lessonFilePath)) {
                    fs.writeFileSync(
                        lessonFilePath,
                        templates.lessonFile(subjectSlug, topicSlug, lessonSlug, lessonOrder),
                        'utf8'
                    );
                    console.log(`      📄 Created Lesson: ${lessonFileName} (order: ${lessonOrder})`);
                }

                lessonOrder += 10; // Increment inner lesson sequence counts
            });

            topicOrder += 10; // Increment high-level topic sequence counts
        });
    });

    console.log('\n🎯 Curriculum generation run complete safely with zero file overwrites.');
}

// Fire the program
generateCurriculum(curriculum);