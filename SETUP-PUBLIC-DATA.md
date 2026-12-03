# Make Reviews, Forum, Q&A Public

## 2-minute Supabase setup

1. Go to https://supabase.com and create a free account
2. Create a new project (name it "luca-ramaci")
3. In the project, go to **SQL Editor** and run:

```sql
create table reviews (
  id bigint generated always as identity primary key,
  name text,
  type text,
  text text,
  stars int default 5,
  date text,
  created_at timestamptz default now()
);

create table forum_posts (
  id bigint generated always as identity primary key,
  category text,
  author text,
  title text,
  content text,
  video text,
  date text,
  created_at timestamptz default now()
);

create table qa (
  id bigint generated always as identity primary key,
  name text,
  question text,
  details text,
  video text,
  answer text,
  date text,
  created_at timestamptz default now()
);

-- Allow public read/write (for this use case)
alter table reviews enable row level security;
create policy "public" on reviews for all using (true) with check (true);
alter table forum_posts enable row level security;
create policy "public" on forum_posts for all using (true) with check (true);
alter table qa enable row level security;
create policy "public" on qa for all using (true) with check (true);
```

4. Go to **Settings → API** and copy:
   - Project URL
   - anon public key

5. Send me both values and I’ll update the site so all reviews, forum posts, and Q&A are visible to everyone.

## Until then
Reviews still save locally in the browser. Once Supabase is connected, every new review appears for all visitors.
