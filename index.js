import express from "express";
import { Pool } from "pg";

const app = express();
const port = 4000;

app.use(express.json());

const pool = new Pool({
    user: "postgres",
    password: "postgres",
    host: "localhost",
    database: "adatabase",
    port: 5432,
});


// ====================================
// THEMES
// ====================================

// GET ALL THEMES
app.get("/themes", async (req, res) => {

    const result = await pool.query(
        "SELECT * FROM themes"
    );

    res.send(result.rows);
});


// GET ONE THEME
app.get("/themes/:id", async (req, res) => {

    const { id } = req.params;

    const result = await pool.query(
        "SELECT * FROM themes WHERE id = $1",
        [id]
    );

    res.send(result.rows[0]);
});


// POST THEME
app.post("/themes", async (req, res) => {

    const { name, description } = req.body;

    const result = await pool.query(
        "INSERT INTO themes(name, description) VALUES($1, $2) RETURNING *",
        [name, description]
    );

    res.send(result.rows[0]);
});


// PUT THEME
app.put("/themes/:id", async (req, res) => {

    const { id } = req.params;
    const { name, description } = req.body;

    const result = await pool.query(
        "UPDATE themes SET name = $1, description = $2 WHERE id = $3 RETURNING *",
        [name, description, id]
    );

    res.send(result.rows[0]);
});


// DELETE THEME
app.delete("/themes/:id", async (req, res) => {

    const { id } = req.params;

    await pool.query(
        "DELETE FROM themes WHERE id = $1",
        [id]
    );

    res.send("theme supprimé");
});


// ====================================
// RESOURCES
// ====================================

// GET ALL RESOURCES
app.get("/resources", async (req, res) => {

    const result = await pool.query(
        "SELECT * FROM resources"
    );

    res.send(result.rows);
});


// GET ONE RESOURCE
app.get("/resources/:id", async (req, res) => {

    const { id } = req.params;

    const result = await pool.query(
        "SELECT * FROM resources WHERE id = $1",
        [id]
    );

    res.send(result.rows[0]);
});


// POST RESOURCE
app.post("/resources", async (req, res) => {

    const {
        type,
        title,
        description,
        url,
        is_ada,
        theme_id
    } = req.body;

    const result = await pool.query(
        `INSERT INTO resources
        (type, title, description, url, is_ada, theme_id)
        VALUES($1, $2, $3, $4, $5, $6)
        RETURNING *`,
        [type, title, description, url, is_ada, theme_id]
    );

    res.send(result.rows[0]);
});


// PUT RESOURCE
app.put("/resources/:id", async (req, res) => {

    const { id } = req.params;

    const {
        type,
        title,
        description,
        url,
        is_ada,
        theme_id
    } = req.body;

    const result = await pool.query(
        `UPDATE resources
        SET
        type = $1,
        title = $2,
        description = $3,
        url = $4,
        is_ada = $5,
        theme_id = $6
        WHERE id = $7
        RETURNING *`,
        [type, title, description, url, is_ada, theme_id, id]
    );

    res.send(result.rows[0]);
});


// DELETE RESOURCE
app.delete("/resources/:id", async (req, res) => {

    const { id } = req.params;

    await pool.query(
        "DELETE FROM resources WHERE id = $1",
        [id]
    );

    res.send("resource supprimée");
});


// ====================================
// RESOURCES SKILLS
// ====================================

// GET ALL
app.get("/resources-skills", async (req, res) => {

    const result = await pool.query(
        "SELECT * FROM resources_skills"
    );

    res.send(result.rows);
});


// POST
app.post("/resources-skills", async (req, res) => {

    const { resource_id, skill_id } = req.body;

    const result = await pool.query(
        `INSERT INTO resources_skills(resource_id, skill_id)
        VALUES($1, $2)
        RETURNING *`,
        [resource_id, skill_id]
    );

    res.send(result.rows[0]);
});


// DELETE
app.delete("/resources-skills", async (req, res) => {

    const { resource_id, skill_id } = req.body;

    await pool.query(
        `DELETE FROM resources_skills
        WHERE resource_id = $1
        AND skill_id = $2`,
        [resource_id, skill_id]
    );

    res.send("relation supprimée");
});


// ====================================
// SKILLS
// ====================================

// GET ALL SKILLS
app.get("/", async (req, res) => {

    const result = await pool.query(
        "SELECT * FROM skills"
    );

    res.send(result.rows);
});


// GET ONE SKILL
app.get("/:id", async (req, res) => {

    const { id } = req.params;

    const result = await pool.query(
        "SELECT * FROM skills WHERE id = $1",
        [id]
    );

    res.send(result.rows[0]);
});


// POST SKILL
app.post("/", async (req, res) => {

    const { name } = req.body;

    const result = await pool.query(
        "INSERT INTO skills(name) VALUES($1) RETURNING *",
        [name]
    );

    res.send(result.rows[0]);
});


// PUT SKILL
app.put("/:id", async (req, res) => {

    const { id } = req.params;
    const { name } = req.body;

    const result = await pool.query(
        "UPDATE skills SET name = $1 WHERE id = $2 RETURNING *",
        [name, id]
    );

    res.send(result.rows[0]);
});


// DELETE SKILL
app.delete("/:id", async (req, res) => {

    const { id } = req.params;

    await pool.query(
        "DELETE FROM skills WHERE id = $1",
        [id]
    );

    res.send("skill supprimé");
});


// ====================================
// SERVER
// ====================================

app.listen(port, () => {
    console.log("ma connexion est établie");
});