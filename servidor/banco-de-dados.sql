-- VESPER 5x5 · banco de dados das contas, moedas, caixas, mercado e trocas (Supabase / PostgreSQL)
-- Como usar: Supabase → SQL Editor → cole este arquivo inteiro → Run. Pode rodar de novo sem perder nada.
-- Segurança: o jogo (no navegador) NÃO mexe direto nas tabelas. Ele só chama as funções do fim deste arquivo,
-- e cada função confere quem está logado, se tem moedas, se o item é dele etc. Assim ninguém cria moedas pelo navegador.
-- O sorteio da caixa também é feito aqui no servidor.

create extension if not exists pgcrypto with schema extensions;

-- ===================== TABELAS =====================
-- contas: ID de login + senha (guardada com bcrypt, nunca em texto). Ninguém de fora lê esta tabela.
create table if not exists public.contas(
  id uuid primary key default gen_random_uuid(),
  login text not null unique,
  senha text not null,
  falhas int not null default 0,
  trava timestamptz,
  criado timestamptz not null default now());
-- sessoes: o "lembrar login". O navegador guarda um código aleatório; aqui fica só o hash dele.
create table if not exists public.sessoes(
  hash text primary key,
  conta uuid not null references public.contas(id) on delete cascade,
  criado timestamptz not null default now(),
  expira timestamptz not null);
create index if not exists sessoes_conta on public.sessoes(conta);
-- cadastros: limita quantas contas uma mesma conexão cria por dia (apagado depois de 2 dias)
create table if not exists public.cadastros(ip text not null, em timestamptz not null default now());
create index if not exists cadastros_ip on public.cadastros(ip, em);
-- perfis: nome no jogo (o que os outros veem, diferente do ID de login), moedas e o que está equipado
create table if not exists public.perfis(
  id uuid primary key references public.contas(id) on delete cascade,
  nome text not null,
  moedas int not null default 50 check (moedas >= 0),
  equip jsonb not null default '{}'::jsonb,
  vitorias int not null default 0,
  ult_vitoria timestamptz,
  vit_dia date,
  vit_hoje int not null default 0,
  criado timestamptz not null default now());
create unique index if not exists perfis_nome on public.perfis(lower(nome));
-- catalogo: o que sai na caixa (itens e prêmios em moedas) e a chance de cada um (igual a jogo/itens/catalogo.js)
create table if not exists public.catalogo(
  item text primary key,
  tier text not null,
  chance numeric not null,
  ord int not null,
  tipo text not null,
  arma int);
alter table public.catalogo add column if not exists valor int;   -- prêmio em moedas (tipo 'moeda'); nulo nos itens
-- itens: cada item que alguém tem (uid único; o mesmo skin pode existir várias vezes)
create table if not exists public.itens(
  uid uuid primary key default gen_random_uuid(),
  dono uuid not null references public.perfis(id) on delete cascade,
  item text not null references public.catalogo(item),
  obtido timestamptz not null default now());
create index if not exists itens_dono on public.itens(dono);
-- anuncios: itens à venda no mercado
create table if not exists public.anuncios(
  id bigint generated always as identity primary key,
  vendedor uuid not null references public.perfis(id) on delete cascade,
  uid uuid not null unique references public.itens(uid) on delete cascade,
  preco int not null check (preco between 1 and 1000000),
  criado timestamptz not null default now());
-- trocas: propostas entre dois jogadores (itens + moedas de cada lado)
create table if not exists public.trocas(
  id bigint generated always as identity primary key,
  de uuid not null references public.perfis(id) on delete cascade,
  para uuid not null references public.perfis(id) on delete cascade,
  itens_de uuid[] not null default '{}',
  itens_para uuid[] not null default '{}',
  moedas_de int not null default 0 check (moedas_de between 0 and 1000000),
  moedas_para int not null default 0 check (moedas_para between 0 and 1000000),
  estado text not null default 'aberta' check (estado in ('aberta','aceita','recusada','cancelada','falhou')),
  criado timestamptz not null default now(),
  fechado timestamptz,
  check (de <> para));
create index if not exists trocas_de on public.trocas(de, estado);
create index if not exists trocas_para on public.trocas(para, estado);
-- vitorias: cada partida só paga uma vez
create table if not exists public.vitorias(
  conta uuid not null references public.perfis(id) on delete cascade,
  chave text not null,
  em timestamptz not null default now(),
  primary key(conta, chave));

-- tranca tudo: o navegador não lê nem escreve nenhuma tabela direto
do $$ declare t text; begin
  foreach t in array array['contas','sessoes','cadastros','perfis','catalogo','itens','anuncios','trocas','vitorias'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on table public.%I from anon, authenticated', t);
  end loop; end $$;

-- ===================== CATÁLOGO =====================
insert into public.catalogo(item, tier, chance, ord, tipo, arma, valor) values
 ('k-aurora','m',0.1,0,'faca',null,null),
 ('k-damasco','f',0.08181818,1,'faca',null,null),
 ('k-tigre','f',0.08181818,2,'faca',null,null),
 ('k-safira','f',0.08181818,3,'faca',null,null),
 ('k-carmesim','f',0.08181818,4,'faca',null,null),
 ('k-borb-fade','f',0.08181818,5,'faca',null,null),
 ('k-rubi','f',0.08181818,6,'faca',null,null),
 ('k-marmore','f',0.08181818,7,'faca',null,null),
 ('k-brasa','f',0.08181818,8,'faca',null,null),
 ('k-espelho','f',0.08181818,9,'faca',null,null),
 ('k-fade','f',0.08181818,10,'faca',null,null),
 ('k-galaxia','f',0.08181818,11,'faca',null,null),
 ('s-p9-azul','c',3.333325,12,'skin',0,null),
 ('s-p9-tijolo','c',3.333325,13,'skin',0,null),
 ('s-pa-oliva','c',3.333325,14,'skin',1,null),
 ('s-50-bronze','c',3.333325,15,'skin',2,null),
 ('s-sc-areia','c',3.333325,16,'skin',3,null),
 ('s-st-floresta','c',3.333325,17,'skin',4,null),
 ('s-fa-urbano','c',3.333325,18,'skin',5,null),
 ('s-fb-deserto','c',3.333325,19,'skin',6,null),
 ('s-esc-caca','c',3.333325,20,'skin',7,null),
 ('s-dmr-artico','c',3.333325,21,'skin',8,null),
 ('s-sn-mata','c',3.333325,22,'skin',9,null),
 ('s-mg-oliva','c',3.333325,23,'skin',10,null),
 ('s-p9-respingo','i',2.5,24,'skin',0,null),
 ('s-pa-ondas','i',2.5,25,'skin',1,null),
 ('s-sc-hex','i',2.5,26,'skin',3,null),
 ('s-st-escamas','i',2.5,27,'skin',4,null),
 ('s-fa-carbono','i',2.5,28,'skin',5,null),
 ('s-fb-cobre','i',2.5,29,'skin',6,null),
 ('s-esc-zebra','i',2.5,30,'skin',7,null),
 ('s-dmr-tri','i',2.5,31,'skin',8,null),
 ('s-sn-noturno','i',2.5,32,'skin',9,null),
 ('s-mg-tigre','i',2.5,33,'skin',10,null),
 ('s-p9-marmore','r',1.375,34,'skin',0,null),
 ('s-50-damasco','r',1.375,35,'skin',2,null),
 ('s-sc-gelo','r',1.375,36,'skin',3,null),
 ('s-st-ambar','r',1.375,37,'skin',4,null),
 ('s-fa-fade','r',1.375,38,'skin',5,null),
 ('s-fb-neon','r',1.375,39,'skin',6,null),
 ('s-esc-tigre','r',1.375,40,'skin',7,null),
 ('s-sn-carbono','r',1.375,41,'skin',9,null),
 ('s-p9-safira','e',0.66666667,42,'skin',0,null),
 ('s-pa-rubi','e',0.66666667,43,'skin',1,null),
 ('s-fa-oleo','e',0.66666667,44,'skin',5,null),
 ('s-dmr-neon','e',0.66666667,45,'skin',8,null),
 ('s-sn-marmorefade','e',0.66666667,46,'skin',9,null),
 ('s-mg-dragao','e',0.66666667,47,'skin',10,null),
 ('s-fa-galaxia','l',0.5,48,'skin',5,null),
 ('s-sn-lava','l',0.5,49,'skin',9,null),
 ('s-50-ouro','l',0.5,50,'skin',2,null),
 ('s-st-pulso','l',0.5,51,'skin',4,null),
 ('m20','i',10,52,'moeda',null,20),
 ('m50','r',5,53,'moeda',null,50),
 ('m100','e',2,54,'moeda',null,100),
 ('m1m','m',0.0001,55,'moeda',null,1000000)
on conflict (item) do update set tier = excluded.tier, chance = excluded.chance, ord = excluded.ord, tipo = excluded.tipo, arma = excluded.arma, valor = excluded.valor;

-- ===================== FUNÇÕES INTERNAS =====================
create or replace function public._hash(p text) returns text language sql immutable set search_path = public as
$$ select encode(extensions.digest(p, 'sha256'), 'hex') $$;

create or replace function public._ip() returns text language plpgsql stable set search_path = public as $$
begin
  return coalesce(btrim(split_part(nullif(current_setting('request.headers', true), '')::json->>'x-forwarded-for', ',', 1)), '?');
exception when others then return '?';
end $$;

-- quem está logado (pelo código da sessão); renova a sessão sozinho
create or replace function public._quem(p_t text) returns uuid language plpgsql security definer set search_path = public as $$
declare u uuid; e timestamptz; h text;
begin
  if p_t is null or length(p_t) < 32 then raise exception 'Entre na sua conta de novo.' using hint = 'sessao'; end if;
  h := _hash(p_t);
  select conta, expira into u, e from sessoes where hash = h;
  if u is null or e < now() then raise exception 'Sua sessão expirou. Entre de novo.' using hint = 'sessao'; end if;
  if e < now() + interval '80 days' then update sessoes set expira = now() + interval '90 days' where hash = h; end if;
  return u;
end $$;

create or replace function public._nova_sessao(p_u uuid) returns text language plpgsql security definer set search_path = public as $$
declare t text := encode(extensions.gen_random_bytes(32), 'hex');
begin
  delete from sessoes where conta = p_u and expira < now();
  insert into sessoes(hash, conta, expira) values (_hash(t), p_u, now() + interval '90 days');
  delete from sessoes where conta = p_u and hash not in (select s.hash from sessoes s where s.conta = p_u order by s.criado desc limit 10);
  return t;
end $$;

create or replace function public._perfil_json(p_u uuid) returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'nome', p.nome, 'moedas', p.moedas, 'equip', p.equip, 'vitorias', p.vitorias, 'login', c.login,
    'itens', coalesce((select json_agg(json_build_object('uid', i.uid, 'item', i.item, 'an', a.id is not null) order by i.obtido desc)
                       from itens i left join anuncios a on a.uid = i.uid where i.dono = p.id), '[]'::json),
    'trocas', (select count(*) from trocas t where t.para = p.id and t.estado = 'aberta'))
  from perfis p join contas c on c.id = p.id where p.id = p_u $$;

-- tira do "equipado" os itens que mudaram de dono
create or replace function public._desequipar(p_dono uuid, p_uids uuid[]) returns void language sql security definer set search_path = public as $$
  update perfis set equip = coalesce((select jsonb_object_agg(e.key, e.value) from jsonb_each(perfis.equip) e
                                      where not ((e.value #>> '{}') = any (select x::text from unnest(p_uids) x))), '{}'::jsonb)
  where id = p_dono $$;

-- ===================== CONTA E LOGIN =====================
create or replace function public.criar_conta(p_login text, p_nome text, p_senha text) returns json
language plpgsql security definer set search_path = public as $$
declare l text := lower(btrim(coalesce(p_login, ''))); n text := regexp_replace(btrim(coalesce(p_nome, '')), '\s+', ' ', 'g'); u uuid; v_ip text := _ip();
begin
  if l !~ '^[a-z0-9_.-]{3,20}$' then return json_build_object('erro', 'O ID de login precisa ter de 3 a 20 caracteres: letras sem acento, números, ponto, hífen ou _.'); end if;
  if n !~ '^[A-Za-zÀ-ÿ0-9 _.-]{3,14}$' then return json_build_object('erro', 'O nome no jogo precisa ter de 3 a 14 caracteres: letras, números, espaço, ponto, hífen ou _.'); end if;
  if lower(n) = l then return json_build_object('erro', 'O nome no jogo tem que ser diferente do ID de login (o ID fica em segredo).'); end if;
  if length(coalesce(p_senha, '')) < 6 or length(p_senha) > 72 then return json_build_object('erro', 'A senha precisa ter de 6 a 72 caracteres.'); end if;
  if exists(select 1 from contas where login = l) then return json_build_object('erro', 'Esse ID de login já existe. Escolha outro.'); end if;
  if exists(select 1 from perfis where lower(nome) = lower(n)) then return json_build_object('erro', 'Esse nome no jogo já está em uso. Escolha outro.'); end if;
  if (select count(*) from cadastros c where c.ip = v_ip and c.em > now() - interval '1 day') >= 5 then
    return json_build_object('erro', 'Muitas contas criadas desta conexão hoje. Tente amanhã.'); end if;
  insert into contas(login, senha) values (l, extensions.crypt(p_senha, extensions.gen_salt('bf', 10))) returning id into u;
  insert into perfis(id, nome) values (u, n);
  insert into cadastros(ip) values (v_ip);
  delete from cadastros where em < now() - interval '2 days';
  return json_build_object('t', _nova_sessao(u), 'perfil', _perfil_json(u));
exception when unique_violation then
  return json_build_object('erro', 'Esse ID ou esse nome acabou de ser usado. Tente outro.');
end $$;

create or replace function public.entrar(p_login text, p_senha text) returns json
language plpgsql security definer set search_path = public as $$
declare l text := lower(btrim(coalesce(p_login, ''))); c contas;
begin
  select * into c from contas where login = l for update;
  if not found then perform pg_sleep(0.25); return json_build_object('erro', 'ID ou senha errados.'); end if;
  if c.trava is not null and c.trava > now() then return json_build_object('erro', 'Muitas tentativas erradas. Espere uns minutos e tente de novo.'); end if;
  if c.senha <> extensions.crypt(coalesce(p_senha, ''), c.senha) then
    update contas set falhas = case when falhas + 1 >= 8 then 0 else falhas + 1 end,
                      trava = case when falhas + 1 >= 8 then now() + interval '10 minutes' else trava end where id = c.id;
    return json_build_object('erro', 'ID ou senha errados.');
  end if;
  update contas set falhas = 0, trava = null where id = c.id;
  return json_build_object('t', _nova_sessao(c.id), 'perfil', _perfil_json(c.id));
end $$;

create or replace function public.sair(p_t text) returns boolean language sql security definer set search_path = public as
$$ delete from sessoes where hash = _hash(coalesce(p_t, '')); select true $$;

create or replace function public.meu_perfil(p_t text) returns json language plpgsql security definer set search_path = public as
$$ begin return _perfil_json(_quem(p_t)); end $$;

-- ===================== CAIXA, VITÓRIA E EQUIPAR =====================
-- sorteio de 1 caixa (mesmas chances do jogo). Se sobrar arredondamento, sai o mais comum (nunca o prêmio máximo).
create or replace function public._sortear(out o_item text, out o_tipo text, out o_valor int) language plpgsql volatile set search_path = public as $$
declare r numeric;
begin
  r := random()::numeric * (select sum(chance) from catalogo);
  select s.item, s.tipo, s.valor into o_item, o_tipo, o_valor
  from (select c.item, c.tipo, c.valor, sum(c.chance) over (order by c.ord) acc from catalogo c) s where s.acc > r order by s.acc limit 1;
  if o_item is null then select c.item, c.tipo, c.valor into o_item, o_tipo, o_valor from catalogo c order by c.ord limit 1; end if;
end $$;

-- abrir 1 ou 10 caixas: custa 50 cada. Item vai para o inventário; prêmio em moedas cai no saldo na hora.
create or replace function public.abrir_caixas(p_t text, p_n int) returns json language plpgsql security definer set search_path = public as $$
declare u uuid := _quem(p_t); n int := coalesce(p_n, 1); m int; d record; novo uuid; res json[] := '{}'; ganho int := 0;
begin
  if n not in (1, 10) then raise exception 'Dá para abrir 1 ou 10 caixas de uma vez.'; end if;
  update perfis set moedas = moedas - 50 * n where id = u and moedas >= 50 * n returning moedas into m;
  if not found then raise exception 'Você precisa de % moedas para abrir % de uma vez.', 50 * n, case when n = 1 then '1 caixa' else n || ' caixas' end; end if;
  for i in 1..n loop
    d := _sortear();
    if d.o_tipo = 'moeda' then
      ganho := ganho + d.o_valor;
      res := res || json_build_object('item', d.o_item, 'valor', d.o_valor);
    else
      insert into itens(dono, item) values (u, d.o_item) returning uid into novo;
      res := res || json_build_object('item', d.o_item, 'uid', novo);
    end if;
  end loop;
  if ganho > 0 then update perfis set moedas = moedas + ganho where id = u returning moedas into m; end if;
  return json_build_object('moedas', m, 'premios', array_to_json(res));
end $$;

-- versão antiga (1 caixa), mantida para quem estiver com o jogo desatualizado
create or replace function public.abrir_caixa(p_t text) returns json language plpgsql security definer set search_path = public as $$
declare j json := abrir_caixas(p_t, 1);
begin
  return json_build_object('uid', j->'premios'->0->>'uid', 'item', j->'premios'->0->>'item', 'valor', (j->'premios'->0->>'valor')::int, 'moedas', (j->>'moedas')::int);
end $$;

-- vitória: +10 moedas. Cada partida paga uma vez, no máximo 1 vitória a cada 2 minutos e 40 por dia.
create or replace function public.registrar_vitoria(p_t text, p_chave text) returns json language plpgsql security definer set search_path = public as $$
declare u uuid := _quem(p_t); p perfis; k text := left(coalesce(p_chave, ''), 80); m int;
begin
  if length(k) < 4 then raise exception 'Partida inválida.'; end if;
  select * into p from perfis where id = u for update;
  if p.ult_vitoria is not null and p.ult_vitoria > now() - interval '2 minutes' then
    return json_build_object('moedas', p.moedas, 'ganho', 0, 'aviso', 'Vitória logo depois da outra: essa não deu moedas.'); end if;
  if p.vit_dia = current_date and p.vit_hoje >= 40 then
    return json_build_object('moedas', p.moedas, 'ganho', 0, 'aviso', 'Limite de 40 vitórias com moedas por dia.'); end if;
  insert into vitorias(conta, chave) values (u, k) on conflict do nothing;
  if not found then return json_build_object('moedas', p.moedas, 'ganho', 0); end if;
  update perfis set moedas = moedas + 10, vitorias = vitorias + 1, ult_vitoria = now(),
                    vit_hoje = case when vit_dia = current_date then vit_hoje + 1 else 1 end, vit_dia = current_date
  where id = u returning moedas into m;
  delete from vitorias where conta = u and em < now() - interval '30 days';
  return json_build_object('moedas', m, 'ganho', 10);
end $$;

-- equipar: p_slot = 'k' (faca) ou 'w0'..'w10' (skin de cada arma); p_uid nulo = volta ao padrão
create or replace function public.equipar(p_t text, p_slot text, p_uid uuid) returns jsonb language plpgsql security definer set search_path = public as $$
declare u uuid := _quem(p_t); c catalogo; e jsonb;
begin
  if coalesce(p_slot, '') !~ '^(k|w([0-9]|10))$' then raise exception 'Lugar inválido.'; end if;
  if p_uid is null then
    update perfis set equip = equip - p_slot where id = u returning equip into e;
  else
    select k.* into c from itens i join catalogo k on k.item = i.item where i.uid = p_uid and i.dono = u;
    if not found then raise exception 'Esse item não é seu.'; end if;
    if (p_slot = 'k' and c.tipo <> 'faca') or (p_slot <> 'k' and (c.tipo <> 'skin' or 'w' || c.arma <> p_slot)) then
      raise exception 'Esse item não serve nessa arma.'; end if;
    update perfis set equip = jsonb_set(equip, array[p_slot], to_jsonb(p_uid::text)) where id = u returning equip into e;
  end if;
  return e;
end $$;

-- ===================== MERCADO =====================
create or replace function public.anunciar(p_t text, p_uid uuid, p_preco int) returns bigint language plpgsql security definer set search_path = public as $$
declare u uuid := _quem(p_t); v_id bigint;
begin
  if p_preco is null or p_preco < 1 or p_preco > 1000000 then raise exception 'O preço tem que ser de 1 a 1.000.000 moedas.'; end if;
  perform 1 from itens where uid = p_uid and dono = u for update;
  if not found then raise exception 'Esse item não é seu.'; end if;
  if exists(select 1 from anuncios where uid = p_uid) then raise exception 'Esse item já está à venda.'; end if;
  if (select count(*) from anuncios where vendedor = u) >= 30 then raise exception 'Você já tem 30 itens à venda.'; end if;
  insert into anuncios(vendedor, uid, preco) values (u, p_uid, p_preco) returning id into v_id;
  return v_id;
end $$;

create or replace function public.cancelar_anuncio(p_t text, p_id bigint) returns boolean language plpgsql security definer set search_path = public as $$
begin
  delete from anuncios where id = p_id and vendedor = _quem(p_t);
  if not found then raise exception 'Anúncio não encontrado.'; end if;
  return true;
end $$;

create or replace function public.ver_mercado(p_t text) returns json language plpgsql security definer set search_path = public as $$
declare u uuid := _quem(p_t);
begin
  return coalesce((select json_agg(x) from (
    select a.id, a.preco, a.uid, i.item, p.nome as vendedor, a.vendedor = u as meu, a.criado
    from anuncios a join itens i on i.uid = a.uid join perfis p on p.id = a.vendedor
    order by a.criado desc limit 400) x), '[]'::json);
end $$;

create or replace function public.comprar(p_t text, p_id bigint) returns json language plpgsql security definer set search_path = public as $$
declare u uuid := _quem(p_t); a anuncios; m int;
begin
  select * into a from anuncios where id = p_id for update;
  if not found then raise exception 'Esse item já foi vendido ou saiu do mercado.'; end if;
  if a.vendedor = u then raise exception 'Esse anúncio é seu.'; end if;
  perform 1 from perfis where id in (u, a.vendedor) order by id for update;
  update perfis set moedas = moedas - a.preco where id = u and moedas >= a.preco returning moedas into m;
  if not found then raise exception 'Moedas insuficientes.'; end if;
  update itens set dono = u, obtido = now() where uid = a.uid and dono = a.vendedor;
  if not found then raise exception 'Esse item não está mais com o vendedor.'; end if;
  update perfis set moedas = moedas + a.preco where id = a.vendedor;
  delete from anuncios where id = a.id;
  perform _desequipar(a.vendedor, array[a.uid]);
  return json_build_object('moedas', m, 'uid', a.uid);
end $$;

-- ===================== TROCAS =====================
create or replace function public.jogadores(p_t text, p_busca text) returns json language plpgsql security definer set search_path = public as $$
declare u uuid := _quem(p_t); b text := replace(replace(replace(btrim(coalesce(p_busca, '')), '\', ''), '%', ''), '_', '\_');
begin
  return coalesce((select json_agg(s.nome) from (select nome from perfis where id <> u and nome ilike '%' || b || '%' order by lower(nome) limit 20) s), '[]'::json);
end $$;

create or replace function public.inventario_de(p_t text, p_nome text) returns json language plpgsql security definer set search_path = public as $$
declare u uuid := _quem(p_t); o uuid;
begin
  select id into o from perfis where lower(nome) = lower(btrim(coalesce(p_nome, '')));
  if o is null then raise exception 'Jogador não encontrado.'; end if;
  return json_build_object('nome', (select nome from perfis where id = o), 'itens',
    coalesce((select json_agg(json_build_object('uid', i.uid, 'item', i.item, 'an', exists(select 1 from anuncios a where a.uid = i.uid)) order by i.obtido desc)
              from itens i where i.dono = o), '[]'::json));
end $$;

create or replace function public.propor_troca(p_t text, p_nome text, p_meus uuid[], p_deles uuid[], p_md int, p_mp int) returns bigint
language plpgsql security definer set search_path = public as $$
declare u uuid := _quem(p_t); o uuid; v_id bigint; md int := coalesce(p_md, 0); mp int := coalesce(p_mp, 0);
        meus uuid[] := coalesce(p_meus, '{}'); deles uuid[] := coalesce(p_deles, '{}');
begin
  select id into o from perfis where lower(nome) = lower(btrim(coalesce(p_nome, '')));
  if o is null then raise exception 'Jogador não encontrado.'; end if;
  if o = u then raise exception 'Não dá pra trocar com você mesmo.'; end if;
  if md < 0 or mp < 0 or md > 1000000 or mp > 1000000 then raise exception 'Quantidade de moedas inválida.'; end if;
  if cardinality(meus) > 12 or cardinality(deles) > 12 then raise exception 'No máximo 12 itens de cada lado.'; end if;
  if cardinality(meus) + cardinality(deles) = 0 then raise exception 'Escolha pelo menos um item.'; end if;
  if (select count(distinct x) from unnest(meus) x) <> cardinality(meus) or (select count(distinct x) from unnest(deles) x) <> cardinality(deles) then
    raise exception 'Item repetido na proposta.'; end if;
  if (select count(*) from itens where uid = any(meus) and dono = u) <> cardinality(meus) then raise exception 'Algum item seu não está mais com você.'; end if;
  if (select count(*) from itens where uid = any(deles) and dono = o) <> cardinality(deles) then raise exception 'Algum item do outro jogador não está mais com ele.'; end if;
  if md > (select moedas from perfis where id = u) then raise exception 'Você não tem essas moedas.'; end if;
  if (select count(*) from trocas where de = u and estado = 'aberta') >= 20 then raise exception 'Você já tem 20 propostas abertas.'; end if;
  insert into trocas(de, para, itens_de, itens_para, moedas_de, moedas_para) values (u, o, meus, deles, md, mp) returning id into v_id;
  return v_id;
end $$;

create or replace function public.minhas_trocas(p_t text) returns json language plpgsql security definer set search_path = public as $$
declare u uuid := _quem(p_t);
begin
  return coalesce((select json_agg(x) from (
    select t.id, t.de = u as minha, pd.nome as de, pp.nome as para, t.moedas_de, t.moedas_para, t.estado, t.criado,
      coalesce((select json_agg(json_build_object('uid', i.uid, 'item', i.item)) from itens i where i.uid = any(t.itens_de)), '[]'::json) as itens_de,
      coalesce((select json_agg(json_build_object('uid', i.uid, 'item', i.item)) from itens i where i.uid = any(t.itens_para)), '[]'::json) as itens_para
    from trocas t join perfis pd on pd.id = t.de join perfis pp on pp.id = t.para
    where (t.de = u or t.para = u) and (t.estado = 'aberta' or t.fechado > now() - interval '7 days')
    order by (t.estado = 'aberta') desc, t.criado desc limit 60) x), '[]'::json);
end $$;

create or replace function public.responder_troca(p_t text, p_id bigint, p_aceitar boolean) returns json
language plpgsql security definer set search_path = public as $$
declare u uuid := _quem(p_t); t trocas;
begin
  select * into t from trocas where id = p_id and para = u for update;
  if not found or t.estado <> 'aberta' then raise exception 'Essa proposta não está mais aberta.'; end if;
  if not coalesce(p_aceitar, false) then
    update trocas set estado = 'recusada', fechado = now() where id = t.id;
    return json_build_object('estado', 'recusada');
  end if;
  perform 1 from perfis where id in (t.de, t.para) order by id for update;
  perform 1 from itens where uid = any(t.itens_de || t.itens_para) order by uid for update;
  if (select count(*) from itens where uid = any(t.itens_de) and dono = t.de) <> cardinality(t.itens_de)
     or (select count(*) from itens where uid = any(t.itens_para) and dono = t.para) <> cardinality(t.itens_para) then
    update trocas set estado = 'falhou', fechado = now() where id = t.id;
    return json_build_object('erro', 'Algum item dessa troca já mudou de dono. A proposta foi cancelada.');
  end if;
  if exists(select 1 from anuncios where uid = any(t.itens_de || t.itens_para)) then
    return json_build_object('erro', 'Algum item dessa troca está à venda no mercado. Tire do mercado antes de trocar.'); end if;
  if (select moedas from perfis where id = t.de) < t.moedas_de then
    return json_build_object('erro', 'Quem mandou a proposta não tem mais as moedas oferecidas.'); end if;
  if (select moedas from perfis where id = t.para) < t.moedas_para then
    return json_build_object('erro', 'Você não tem as moedas pedidas nessa troca.'); end if;
  update itens set dono = t.para, obtido = now() where uid = any(t.itens_de);
  update itens set dono = t.de, obtido = now() where uid = any(t.itens_para);
  update perfis set moedas = moedas - t.moedas_de + t.moedas_para where id = t.de;
  update perfis set moedas = moedas - t.moedas_para + t.moedas_de where id = t.para;
  perform _desequipar(t.de, t.itens_de);
  perform _desequipar(t.para, t.itens_para);
  update trocas set estado = 'aceita', fechado = now() where id = t.id;
  return json_build_object('estado', 'aceita', 'perfil', _perfil_json(u));
end $$;

create or replace function public.cancelar_troca(p_t text, p_id bigint) returns boolean language plpgsql security definer set search_path = public as $$
begin
  update trocas set estado = 'cancelada', fechado = now() where id = p_id and de = _quem(p_t) and estado = 'aberta';
  if not found then raise exception 'Essa proposta não está mais aberta.'; end if;
  return true;
end $$;

-- ===================== PERMISSÕES =====================
-- funções internas: ninguém de fora chama
revoke all on function public._hash(text), public._ip(), public._quem(text), public._nova_sessao(uuid), public._perfil_json(uuid),
  public._desequipar(uuid, uuid[]), public._sortear() from public, anon, authenticated;
-- funções do jogo: o navegador chama (com a chave pública)
revoke all on function public.criar_conta(text, text, text), public.entrar(text, text), public.sair(text), public.meu_perfil(text),
  public.abrir_caixa(text), public.abrir_caixas(text, int), public.registrar_vitoria(text, text), public.equipar(text, text, uuid), public.anunciar(text, uuid, int),
  public.cancelar_anuncio(text, bigint), public.ver_mercado(text), public.comprar(text, bigint), public.jogadores(text, text),
  public.inventario_de(text, text), public.propor_troca(text, text, uuid[], uuid[], int, int), public.minhas_trocas(text),
  public.responder_troca(text, bigint, boolean), public.cancelar_troca(text, bigint) from public;
grant execute on function public.criar_conta(text, text, text), public.entrar(text, text), public.sair(text), public.meu_perfil(text),
  public.abrir_caixa(text), public.abrir_caixas(text, int), public.registrar_vitoria(text, text), public.equipar(text, text, uuid), public.anunciar(text, uuid, int),
  public.cancelar_anuncio(text, bigint), public.ver_mercado(text), public.comprar(text, bigint), public.jogadores(text, text),
  public.inventario_de(text, text), public.propor_troca(text, text, uuid[], uuid[], int, int), public.minhas_trocas(text),
  public.responder_troca(text, bigint, boolean), public.cancelar_troca(text, bigint) to anon, authenticated;
