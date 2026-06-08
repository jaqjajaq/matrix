/// <reference types="node" />
import fs from 'node:fs'
import path from 'node:path'
import { parse } from 'yaml'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NUXT_PUBLIC_SUPABASE_URL!,
  process.env.NUXT_SUPABASE_SECRET_KEY! // service key for script execution
)

interface QuestionGroupSeed {
  groupRef: string
  title?: string
  content: string
  img?: string
}

interface QuestionSeed {
  subject: string
  topic: string
  subtopic?: string
  difficulty: number
  groupRef?: string
  payload: Record<string, any>
}

async function seed() {
  const groupRefMap: Record<string, string> = {}

  // Resolve absolute paths targeting .yml files
  const groupsPath = path.resolve(process.cwd(), 'scripts/seed/groups.yaml')
  const questionsPath = path.resolve(process.cwd(), 'scripts/seed/questions.yaml')

  // --- STAGE 1: Extract and Process Question Groups ---
  if (fs.existsSync(groupsPath)) {
    console.log('⏳ Parsing group structures from YAML storage...')
    const rawGroups: QuestionGroupSeed[] = parse(fs.readFileSync(groupsPath, 'utf-8'))

    if (rawGroups && rawGroups.length > 0) {
      // Strip out local reference key before sending payload to Postgres
      const groupsToInsert = rawGroups.map(({ groupRef, ...dbData }) => dbData)

      const { data: insertedGroups, error: groupError } = await supabase
        .from('question_groups')
        .insert(groupsToInsert)
        .select('id, content')

      if (groupError) {
        console.error('❌ Question group insertion failed:', groupError)
        process.exit(1)
      }

      // Re-map real database UUIDs back to our local groupRef strings
      if (insertedGroups) {
        insertedGroups.forEach((dbGroup) => {
          const match = rawGroups.find((g) => g.content === dbGroup.content)
          if (match) {
            groupRefMap[match.groupRef] = dbGroup.id
          }
        })
      }
      console.log(`✓ Seeded ${insertedGroups?.length || 0} relational groups successfully.`)
    }
  } else {
    console.warn('⚠️ No structural groups found at source path, skipping Stage 1.')
  }

  // --- STAGE 2: Extract and Process Individual Questions ---
  if (!fs.existsSync(questionsPath)) {
    console.error('❌ Error: Target question yml dataset does not exist.')
    process.exit(1)
  }

  console.log('⏳ Parsing core items from YAML data stream...')
  const rawQuestions: QuestionSeed[] = parse(fs.readFileSync(questionsPath, 'utf-8'))

  const questionsToInsert = rawQuestions.map((q) => {
    // Destructure out 'groupRef' so it doesn't trigger column mutation errors in Supabase
    const { groupRef, ...dbQuestion } = q as any

    if (groupRef) {
      const dbUuid = groupRefMap[groupRef]
      if (dbUuid) {
        dbQuestion.group_id = dbUuid // Inject the newly assigned foreign key relationship safely
      } else {
        console.warn(`⚠️ Warning: groupRef "${groupRef}" lacks a registry match inside database records.`)
      }
    }
    return dbQuestion
  })

  console.log(`⏳ Synchronizing ${questionsToInsert.length} items into questions registry...`)
  const { data: insertedQuestions, error: questionError } = await supabase
    .from('questions')
    .insert(questionsToInsert)
    .select('id')

  if (questionError) {
    console.error('❌ Question batch execution failed:', questionError)
    process.exit(1)
  }

  console.log(`✓ Seeded ${insertedQuestions?.length || 0} production items into database system.`)
  console.log('🎉 Seeding matrix compiled completely via YAML configurations.')
}

seed()