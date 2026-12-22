-- Kahoot Navideño Ren: pega TODO esto en Supabase > SQL Editor y pulsa Run
create table if not exists public.kahoot_scores (
  id text primary key,
  name text not null,
  avatar jsonb not null default '{}'::jsonb,
  score int not null default 0,
  streak int not null default 0,
  correct int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- Nadie puede leer ni escribir la tabla directamente: solo a través de la función
create index if not exists kahoot_scores_leaderboard_idx on public.kahoot_scores (score desc, correct desc, created_at asc);
alter table public.kahoot_scores enable row level security;
revoke all on public.kahoot_scores from anon, authenticated;
create or replace function public.kahoot_score(
  p_id text default null, p_name text default null, p_avatar jsonb default null,
  p_score int default 0, p_streak int default 0, p_correct int default 0
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v jsonb;
begin
  if p_id is not null and p_id ~ '^[a-z0-9]{6,40}$' then
    insert into kahoot_scores (id, name, avatar, score, streak, correct)
    values (
      p_id,
      coalesce(nullif(left(trim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g')), 14), ''), 'Jugador'),
      case when p_avatar is not null and length(p_avatar::text) < 200 then p_avatar else '{"c":0}'::jsonb end,
      greatest(0, least(coalesce(p_score, 0), 60000)),
      greatest(0, least(coalesce(p_streak, 0), 20)),
      greatest(0, least(coalesce(p_correct, 0), 20))
    )
    on conflict (id) do update set
      name = excluded.name, avatar = excluded.avatar, score = excluded.score,
      streak = excluded.streak, correct = excluded.correct, updated_at = now();
  end if;
  with r as (
    select id, name, avatar, score, streak, correct,
           row_number() over (order by score desc, correct desc, created_at) as pos
    from kahoot_scores
  )
  select jsonb_build_object(
    'total', (select count(*) from r),
    'top', coalesce((select jsonb_agg(jsonb_build_object(
              'n', name, 'o', avatar, 's', score, 'st', streak, 'ok', correct, 'r', pos,
              'me', id is not distinct from p_id) order by pos)
            from r where pos <= 10), '[]'::jsonb),
    'me', (select jsonb_build_object('r', pos, 's', score, 'st', streak, 'ok', correct) from r where id = p_id)
  ) into v;
  return v;
end $$;
revoke all on function public.kahoot_score(text, text, jsonb, int, int, int) from public;
grant execute on function public.kahoot_score(text, text, jsonb, int, int, int) to anon, authenticated;
