-- ============================================
-- Fil & Aiguille — schéma Supabase
-- À coller dans SQL Editor sur supabase.com puis "Run"
-- ============================================

-- Table des commandes
create table if not exists commandes (
  id text primary key,
  client text not null,
  piece text not null,
  modele text not null,
  stage text not null default 'recu',      -- 'recu' | 'livre'
  depot text,
  due text,
  tissu text,
  urgent boolean default false,
  created_at timestamptz default now()
);

-- Table des réglages (une seule ligne, id fixe = 1)
create table if not exists reglages (
  id int primary key default 1,
  nom text default 'Fil & Aiguille',
  adresse text default '',
  canal text default 'WhatsApp',
  devise text default 'EUR (€)',
  telephone text default '',
  email text default '',
  updated_at timestamptz default now()
);

-- Active la sécurité au niveau ligne
alter table commandes enable row level security;
alter table reglages enable row level security;

-- Politiques ouvertes : suffisant pour un usage interne à 2 personnes
-- sans compte utilisateur. Pour aller plus loin (comptes séparés
-- gérant / assistante), on pourra ajouter Supabase Auth plus tard.
create policy "allow all commandes" on commandes
  for all using (true) with check (true);

create policy "allow all reglages" on reglages
  for all using (true) with check (true);

-- Active le temps réel : les deux appareils voient les changements
-- de l'autre sans recharger la page
alter publication supabase_realtime add table commandes;
alter publication supabase_realtime add table reglages;

-- Ligne de réglages par défaut
insert into reglages (id, nom, adresse, canal, devise, telephone, email)
values (1, 'Fil & Aiguille', '12 rue des Tisserands, Lyon', 'WhatsApp', 'EUR (€)', '06 00 00 00 00', 'contact@filaiguille.fr')
on conflict (id) do nothing;

-- Commandes de départ (les mêmes que dans la démo)
insert into commandes (id, client, piece, modele, stage, depot, due, tissu, urgent) values
  ('C-014', 'Camille Nguyen', 'Robe de soirée', 'Grand boubou', 'recu', '2 août', '12 août', 'Soie ivoire', false),
  ('C-015', 'Théo Marchand', 'Costume 3 pièces', 'Costume africain', 'recu', '30 juillet', '9 août', 'Laine anthracite', true),
  ('C-016', 'Inès Bouzid', 'Retouche blazer', '2 pièces', 'recu', '6 août', '14 août', '—', false),
  ('C-017', 'Paul Renaud', 'Chemise sur-mesure', 'Chemise manche longue', 'recu', '1 août', '10 août', 'Popeline bleu ciel', true),
  ('C-018', 'Léa Fontaine', 'Robe de mariée', 'Grand boubou', 'recu', '20 juillet', '20 août', 'Dentelle chantilly', false),
  ('C-019', 'Marc Dubreuil', 'Ensemble sur-mesure', '3/4', 'recu', '7 août', '16 août', 'Coton chino', false),
  ('C-020', 'Sofia Almeida', 'Tenue kimono', '2 pièces', 'livre', '22 juillet', '5 août', 'Crêpe imprimé', false),
  ('C-021', 'Yanis Kader', 'Chemise d''été', 'Chemise manche courte', 'recu', '5 août', '9 août', '—', false)
on conflict (id) do nothing;
