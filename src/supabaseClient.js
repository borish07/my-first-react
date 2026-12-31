import { createClient } from '@supabase/supabase-js'

const supabaseUrl = ['https://mkjipbvkespwbhvrcjnk', '.supabase.co'].join('')
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ramlwYnZrZXNwd2JodnJjam5rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg2NjE4MDcsImV4cCI6MjExNDIzNzgwN30.OejgqBRSWXRIw__tKMUFlOI38-pLGL2MEnetjE2Vwfw'

export const supabase = createClient(supabaseUrl, supabaseKey)