-- ============================================================
--  Adatabase — Script PostgreSQL
-- ============================================================
DROP TABLE IF EXISTS resources_skills;
DROP TABLE IF EXISTS resources;
DROP TABLE IF EXISTS skills;
DROP TABLE IF EXISTS themes;
DROP TYPE IF EXISTS resource_type;
-- ------------------------------------------------------------
-- TYPE ENUM pour resource_type
-- ------------------------------------------------------------
CREATE TYPE resource_type AS ENUM ('guide', 'video', 'exercise', 'projet');
-- ------------------------------------------------------------
CREATE TABLE skills (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL
);
INSERT INTO skills (name)
VALUES ('JavaScript'),
    ('PostgreSQL'),
    ('React'),
    ('Node.js'),
    ('CSS');
-- ------------------------------------------------------------
CREATE TABLE themes (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
INSERT INTO themes (name, description)
VALUES (
        'Frontend',
        'Tout ce qui concerne le développement côté client'
    ),
    (
        'Backend',
        'Tout ce qui concerne le développement côté serveur'
    ),
    (
        'Base de données',
        'Modélisation et requêtes SQL'
    );
-- ------------------------------------------------------------
CREATE TABLE resources (
    id SERIAL PRIMARY KEY,
    type resource_type NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    url TEXT,
    is_ada BOOLEAN DEFAULT FALSE,
    theme_id INTEGER REFERENCES themes(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
INSERT INTO resources (type, title, description, url, is_ada, theme_id)
VALUES (
        'guide',
        'Introduction à Express.js',
        'Guide de démarrage avec Express',
        'https://expressjs.com',
        TRUE,
        2
    ),
    (
        'video',
        'Apprendre React en 1h',
        'Tutoriel vidéo React pour débutants',
        'https://youtube.com',
        FALSE,
        1
    ),
    (
        'exercise',
        'Requêtes SQL avancées',
        'Exercices sur les jointures et agrégats',
        'https://adatech.fr',
        TRUE,
        3
    ),
    (
        'projet',
        'Adatabase',
        'Projet fil rouge base de données',
        'https://github.com/adatechschool',
        TRUE,
        3
    );
-- ------------------------------------------------------------
CREATE TABLE resources_skills (
    resource_id INTEGER NOT NULL REFERENCES resources(id),
    skill_id INTEGER NOT NULL REFERENCES skills(id),
    PRIMARY KEY (resource_id, skill_id)
);
INSERT INTO resources_skills (resource_id, skill_id)
VALUES (1, 4),
    -- Express.js → Node.js
    (2, 3),
    -- React → React
    (2, 1),
    -- React → JavaScript
    (3, 2),
    -- SQL → PostgreSQL
    (4, 2);