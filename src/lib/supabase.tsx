import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ynzdotfeummixpucysuv.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InluemRvdGZldW1taXhwdWN5c3V2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE4Njk5MTgsImV4cCI6MjA4NzQ0NTkxOH0.3yxb009Y3LVgYfmz8dFUQfGNQYwMno0pRPw5SyIPz1w';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);