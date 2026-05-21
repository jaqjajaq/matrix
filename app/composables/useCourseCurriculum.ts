export type CourseNodeType = 'subtest' | 'subject' | 'topic' | 'lesson'

export interface CourseNode {
  type: CourseNodeType
  id: string          
  title: string
  description?: string
  order?: number
  children?: CourseNode[]
}

export function useCourseCurriculum(course: any) {
  const allSlugs: string[] = course.subtests 
    ? course.subtests.flatMap((s: any) => s.topics || [])
    : course.modules || []

  const uniqueLessons = [...new Set(allSlugs)]
  const uniqueSubjects = [...new Set(uniqueLessons.map(slug => slug.split('/')[0]))]
  const uniqueTopics = [...new Set(uniqueLessons.map(slug => {
    const parts = slug.split('/')
    return `${parts[0]}/${parts[1]}`
  }))]

  // Fetch all metadata
  const { data: metaPool, pending } = useAsyncData(`meta-${course.slug}`, async () => {
    if (uniqueLessons.length === 0) return { subjects: [], topics: [], lessons: [] }

    const [subjects, topics, lessons] = await Promise.all([
      queryCollection('subjects').where('slug', 'IN', uniqueSubjects).all(),
      queryCollection('topics').where('slug', 'IN', uniqueTopics).all(),
      queryCollection('lessons').where('slug', 'IN', uniqueLessons).order('order', 'ASC').all()
    ])

    return { subjects, topics, lessons }
  })

  const buildSubjectsTree = (slugs: string[]): CourseNode[] => {
    // GUARD 1: If metaPool hasn't resolved yet, return an empty tree until it does
    if (!metaPool.value) return []
    
    const { subjects, topics, lessons } = metaPool.value
    const subjectMap = new Map<string, CourseNode>()

    for (const slug of slugs) {
      const parts = slug.split('/')
      if (parts.length < 3) continue

      const subjectSlug = parts[0]!
      const topicSlug = `${parts[0]}/${parts[1]}`

      // GUARD 2: Only build a lesson node if it ACTUALLY exists in your database
      const lMeta = lessons.find((l: any) => l.slug === slug)
      if (!lMeta) continue // If the file is missing, skip it completely

      // Now we know the lesson exists, we can safely assemble its parent tree branches
      
      // A. Setup Subject Node
      if (!subjectMap.has(subjectSlug)) {
        const sMeta = subjects.find((s: any) => s.slug === subjectSlug)
        subjectMap.set(subjectSlug, {
          type: 'subject',
          id: subjectSlug,
          title: sMeta?.title || formatFallback(subjectSlug),
          description: sMeta?.description,
          children: []
        })
      }
      const subjectNode = subjectMap.get(subjectSlug)!

      // B. Setup Topic Node
      let topicNode = subjectNode.children!.find(t => t.id === topicSlug)
      if (!topicNode) {
        const tMeta = topics.find((t: any) => t.slug === topicSlug)
        topicNode = {
          type: 'topic',
          id: topicSlug,
          title: tMeta?.title || formatFallback(parts[1]!),
          description: tMeta?.description,
          order: tMeta?.order || 0,
          children: []
        }
        subjectNode.children!.push(topicNode)
      }

      // C. Setup Lesson Node
      if (!topicNode.children!.find(l => l.id === slug)) {
        topicNode.children!.push({
          type: 'lesson',
          id: slug,
          title: lMeta.title, // Guaranteed to exist because of GUARD 2
          description: lMeta.description,
          order: lMeta.order || 0
        })
      }
    }

    // Sort Topics cleanly
    const finalSubjects = Array.from(subjectMap.values())
    for (const sub of finalSubjects) {
      sub.children!.sort((a, b) => (a.order || 0) - (b.order || 0))
    }
    return finalSubjects
  }

  const courseTree = computed<CourseNode[]>(() => {
    if (!metaPool.value) return []

    if (course.subtests && course.subtests.length > 0) {
      return course.subtests.map((subtest: any) => {
        const children = buildSubjectsTree(subtest.topics)
        return {
          type: 'subtest',
          id: subtest.title,
          title: subtest.title,
          // If a subtest has no valid children because files were missing, keep it clean
          children: children
        }
      })
    }
    return buildSubjectsTree(course.modules || [])
  })

  const globalSubjectTree = computed<CourseNode[]>(() => {
    return buildSubjectsTree(allSlugs)
  })

  function formatFallback(token: string): string {
    return token.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  }

  return { courseTree, globalSubjectTree, pending }
}