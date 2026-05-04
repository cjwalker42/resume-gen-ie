/**
 * /server.js
 * Node.js Express Backend for Resume Genie - Normalized Schema
 */

const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const app = express();
const intPort = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database Setup
const strDbDir = path.join(__dirname, 'db');
if (!fs.existsSync(strDbDir)) {
    fs.mkdirSync(strDbDir);
}

const strDbPath = path.join(strDbDir, 'resume-genie.db');
const objDb = new sqlite3.Database(strDbPath);

/**
 * Initialize Normalized Database Tables
 */
objDb.serialize(() => {
    // Enable Foreign Keys
    objDb.run("PRAGMA foreign_keys = ON");

    // Settings Table
    objDb.run(`CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT
    )`);

    // About Table
    objDb.run(`CREATE TABLE IF NOT EXISTS about (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT,
        linkedin TEXT,
        phone TEXT,
        address TEXT,
        website TEXT,
        objective_statement TEXT,
        is_included INTEGER NOT NULL DEFAULT 1
    )`);

    // Work Experience Table
    objDb.run(`CREATE TABLE IF NOT EXISTS work_experience (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        organization TEXT,
        location TEXT,
        start TEXT,
        end TEXT,
        display_order INTEGER NOT NULL,
        is_included INTEGER NOT NULL DEFAULT 1
    )`);

    // Projects Table
    objDb.run(`CREATE TABLE IF NOT EXISTS projects (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        date TEXT,
        display_order INTEGER NOT NULL,
        is_included INTEGER NOT NULL DEFAULT 1
    )`);

    // Education Table
    objDb.run(`CREATE TABLE IF NOT EXISTS education (
        id TEXT PRIMARY KEY,
        degree TEXT NOT NULL,
        institution TEXT,
        location TEXT,
        start TEXT,
        end TEXT,
        display_order INTEGER NOT NULL,
        is_included INTEGER NOT NULL DEFAULT 1
    )`);

    // Skills Table
    objDb.run(`CREATE TABLE IF NOT EXISTS skills (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        display_order INTEGER NOT NULL,
        is_included INTEGER NOT NULL DEFAULT 1
    )`);

    // Certifications Table
    objDb.run(`CREATE TABLE IF NOT EXISTS certifications (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        date TEXT,
        display_order INTEGER NOT NULL,
        is_included INTEGER NOT NULL DEFAULT 1
    )`);

    // Awards Table
    objDb.run(`CREATE TABLE IF NOT EXISTS awards (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        date TEXT,
        display_order INTEGER NOT NULL,
        is_included INTEGER NOT NULL DEFAULT 1
    )`);

    // Details Tables (One per section with details)
    const arrSectionsWithDetails = ['work_experience', 'projects', 'education', 'certifications', 'awards'];
    arrSectionsWithDetails.forEach(section => {
        objDb.run(`CREATE TABLE IF NOT EXISTS details_${section} (
            id TEXT PRIMARY KEY,
            entry_id TEXT NOT NULL,
            content TEXT NOT NULL,
            display_order INTEGER NOT NULL,
            FOREIGN KEY(entry_id) REFERENCES ${section}(id) ON DELETE CASCADE
        )`);
    });
});

/**
 * API Routes
 */

/**
 * GET /api/data
 * Fetch all resume data from normalized tables
 */
app.get('/api/data', async (req, res) => {
    try {
        const objResult = {
            objSettings: {},
            objResumeData: {
                objAbout: {},
                arrWorkExperience: [],
                arrProjects: [],
                arrEducation: [],
                arrSkills: [],
                arrCertifications: [],
                arrAwards: []
            }
        };

        // Settings
        const arrSettings = await fnAll("SELECT * FROM settings");
        arrSettings.forEach(s => objResult.objSettings[s.key] = s.value);

        // About
        const arrAbout = await fnAll("SELECT * FROM about WHERE is_included = 1 LIMIT 1");
        if (arrAbout.length > 0) {
            const a = arrAbout[0];
            objResult.objResumeData.objAbout = {
                strName: a.name,
                strEmail: a.email,
                strLinkedIn: a.linkedin,
                strPhone: a.phone,
                strAddress: a.address,
                strWebsite: a.website,
                strObjective: a.objective_statement
            };
        }

        // Helper to load section with details
        const fnLoadSection = async (strTable, strSortField = 'display_order') => {
            const arrEntries = await fnAll(`SELECT * FROM ${strTable} ORDER BY ${strSortField} ASC`);
            const strDetailsTable = `details_${strTable}`;
            let arrAllDetails = [];
            
            // Check if details table exists
            const rowCheck = await fnGet("SELECT name FROM sqlite_master WHERE type='table' AND name=?", [strDetailsTable]);
            if (rowCheck) {
                arrAllDetails = await fnAll(`SELECT * FROM ${strDetailsTable} ORDER BY display_order ASC`);
            }

            return arrEntries.map(e => ({
                ...e,
                boolIsIncluded: !!e.is_included,
                arrDetails: arrAllDetails.filter(d => d.entry_id === e.id).map(d => d.content)
            }));
        };

        // Work Experience
        const arrWork = await fnLoadSection('work_experience');
        objResult.objResumeData.arrWorkExperience = arrWork.map(e => ({
            id: e.id,
            strTitle: e.title,
            strOrganization: e.organization,
            strLocation: e.location,
            strStart: e.start,
            strEnd: e.end,
            boolIsIncluded: e.boolIsIncluded,
            arrDetails: e.arrDetails
        }));

        // Projects
        const arrProjects = await fnLoadSection('projects');
        objResult.objResumeData.arrProjects = arrProjects.map(e => ({
            id: e.id,
            strName: e.name,
            strDate: e.date,
            boolIsIncluded: e.boolIsIncluded,
            arrDetails: e.arrDetails
        }));

        // Education
        const arrEdu = await fnLoadSection('education');
        objResult.objResumeData.arrEducation = arrEdu.map(e => ({
            id: e.id,
            strDegree: e.degree,
            strInstitution: e.institution,
            strLocation: e.location,
            strStart: e.start,
            strEnd: e.end,
            boolIsIncluded: e.boolIsIncluded,
            arrDetails: e.arrDetails
        }));

        // Skills
        const arrSkills = await fnLoadSection('skills');
        objResult.objResumeData.arrSkills = arrSkills.map(e => ({
            id: e.id,
            strName: e.name,
            boolIsIncluded: e.boolIsIncluded
        }));

        // Certifications
        const arrCerts = await fnLoadSection('certifications');
        objResult.objResumeData.arrCertifications = arrCerts.map(e => ({
            id: e.id,
            strName: e.name,
            strDate: e.date,
            boolIsIncluded: e.boolIsIncluded,
            arrDetails: e.arrDetails
        }));

        // Awards
        const arrAwards = await fnLoadSection('awards');
        objResult.objResumeData.arrAwards = arrAwards.map(e => ({
            id: e.id,
            strName: e.name,
            strDate: e.date,
            boolIsIncluded: e.boolIsIncluded,
            arrDetails: e.arrDetails
        }));

        res.json({ success: true, data: objResult });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

/**
 * POST /api/settings
 */
app.post('/api/settings', (req, res) => {
    const { strKey, strValue } = req.body;
    objDb.run("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)", [strKey, strValue], (err) => {
        if (err) return res.status(500).json({ success: false, error: err.message });
        res.json({ success: true });
    });
});

/**
 * POST /api/about
 */
app.post('/api/about', (req, res) => {
    const { strName, strEmail, strLinkedIn, strPhone, strAddress, strWebsite, strObjective } = req.body;
    
    // We enforce one active row logic here
    objDb.serialize(() => {
        objDb.run("DELETE FROM about"); // For now, we only store one about entry as per rules
        objDb.run(`INSERT INTO about (id, name, email, linkedin, phone, address, website, objective_statement, is_included) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
            [uuidv4(), strName, strEmail, strLinkedIn, strPhone, strAddress, strWebsite, strObjective],
            (err) => {
                if (err) return res.status(500).json({ success: false, error: err.message });
                res.json({ success: true });
            }
        );
    });
});

/**
 * Generic POST /api/section/:name
 */
app.post('/api/section/:name', (req, res) => {
    const strSection = req.params.name; // e.g., work_experience
    const objEntry = req.body;
    const strId = objEntry.id || uuidv4();

    objDb.serialize(() => {
        let strSql = "";
        let arrParams = [];

        if (strSection === 'work_experience') {
            strSql = `INSERT OR REPLACE INTO work_experience (id, title, organization, location, start, end, display_order, is_included) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
            arrParams = [strId, objEntry.strTitle, objEntry.strOrganization, objEntry.strLocation, objEntry.strStart, objEntry.strEnd, objEntry.display_order || 0, objEntry.boolIsIncluded ? 1 : 0];
        } else if (strSection === 'projects') {
            strSql = `INSERT OR REPLACE INTO projects (id, name, date, display_order, is_included) VALUES (?, ?, ?, ?, ?)`;
            arrParams = [strId, objEntry.strName, objEntry.strDate, objEntry.display_order || 0, objEntry.boolIsIncluded ? 1 : 0];
        } else if (strSection === 'education') {
            strSql = `INSERT OR REPLACE INTO education (id, degree, institution, location, start, end, display_order, is_included) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
            arrParams = [strId, objEntry.strDegree, objEntry.strInstitution, objEntry.strLocation, objEntry.strStart, objEntry.strEnd, objEntry.display_order || 0, objEntry.boolIsIncluded ? 1 : 0];
        } else if (strSection === 'skills') {
            strSql = `INSERT OR REPLACE INTO skills (id, name, display_order, is_included) VALUES (?, ?, ?, ?)`;
            arrParams = [strId, objEntry.strName, objEntry.display_order || 0, objEntry.boolIsIncluded ? 1 : 0];
        } else if (strSection === 'certifications') {
            strSql = `INSERT OR REPLACE INTO certifications (id, name, date, display_order, is_included) VALUES (?, ?, ?, ?, ?)`;
            arrParams = [strId, objEntry.strName, objEntry.strDate, objEntry.display_order || 0, objEntry.boolIsIncluded ? 1 : 0];
        } else if (strSection === 'awards') {
            strSql = `INSERT OR REPLACE INTO awards (id, name, date, display_order, is_included) VALUES (?, ?, ?, ?, ?)`;
            arrParams = [strId, objEntry.strName, objEntry.strDate, objEntry.display_order || 0, objEntry.boolIsIncluded ? 1 : 0];
        }

        objDb.run(strSql, arrParams, function(err) {
            if (err) return res.status(500).json({ success: false, error: err.message });

            // Handle Details if section supports them
            const strDetailsTable = `details_${strSection}`;
            objDb.get("SELECT name FROM sqlite_master WHERE type='table' AND name=?", [strDetailsTable], (err, row) => {
                if (row && objEntry.arrDetails) {
                    objDb.run(`DELETE FROM ${strDetailsTable} WHERE entry_id = ?`, [strId], () => {
                        const objStmt = objDb.prepare(`INSERT INTO ${strDetailsTable} (id, entry_id, content, display_order) VALUES (?, ?, ?, ?)`);
                        objEntry.arrDetails.forEach((content, idx) => {
                            objStmt.run(uuidv4(), strId, content, idx);
                        });
                        objStmt.finalize();
                        res.json({ success: true, id: strId });
                    });
                } else {
                    res.json({ success: true, id: strId });
                }
            });
        });
    });
});

/**
 * DELETE /api/section/:name/:id
 */
app.delete('/api/section/:name/:id', (req, res) => {
    const { name, id } = req.params;
    objDb.run(`DELETE FROM ${name} WHERE id = ?`, [id], (err) => {
        if (err) return res.status(500).json({ success: false, error: err.message });
        res.json({ success: true });
    });
});

/**
 * POST /api/reorder/:name
 */
app.post('/api/reorder/:name', (req, res) => {
    const strSection = req.params.name;
    const { arrIds } = req.body;
    objDb.serialize(() => {
        const objStmt = objDb.prepare(`UPDATE ${strSection} SET display_order = ? WHERE id = ?`);
        arrIds.forEach((id, idx) => objStmt.run(idx, id));
        objStmt.finalize();
        res.json({ success: true });
    });
});

/**
 * Helpers
 */
function fnAll(strSql, arrParams = []) {
    return new Promise((resolve, reject) => {
        objDb.all(strSql, arrParams, (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
}

function fnGet(strSql, arrParams = []) {
    return new Promise((resolve, reject) => {
        objDb.get(strSql, arrParams, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
}

app.listen(intPort, () => {
    console.log(`Normalized backend server running on http://localhost:${intPort}`);
});
