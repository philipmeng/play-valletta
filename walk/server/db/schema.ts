import {sql} from 'drizzle-orm'
import {sqliteTable, text, index} from 'drizzle-orm/sqlite-core'

export const feedback = sqliteTable('feedback', {
  id: text('id').primaryKey(),
  created: text('created_at').notNull().default(sql`CURRENT_TIMESTAMP`),
  topic: text('topic').notNull(),
  message: text('message').notNull(),
  delivery: text('delivery').notNull().default('pending'),
  attempted: text('attempted_at')
}, table => [index('feedback_created').on(table.created)])
