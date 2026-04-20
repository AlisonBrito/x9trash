
const axios = require("axios");
const path = require('path');
const express = require("express");


const app = express();
const PORT = 3001;
const RAILS_API_URL =  "http://localhost:3000";

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


app.post('/reports', async (req, res) => {
    try {
        const response = await axios.post(`${RAILS_API_URL}/reports`, req.body, {
            headers: { 
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });
        res.status(201).json(response.data);
    } catch (error) {
        console.error("Erro no POST /reports:", error.message);
        res.status(error.response?.status || 500).json(error.response?.data || { error: 'Internal Server Error' });
    }
});


app.get('/reports', async (req, res) => {
    try {
        const { page } = req.query;
        const response = await axios.get(`${RAILS_API_URL}/reports`, {
            params: { page: page },
            headers: { 
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });
        res.status(200).json(response.data);
    } catch (error) {
        console.error("Erro no GET /reports:", error.message);
        res.status(error.response?.status || 500).json(error.response?.data || { error: 'Internal Server Error' });
    }
});

app.get('/api-data/reports/:slug', async (req, res) => {
    try {
        const { slug } = req.params;
        const response = await axios.get(`${RAILS_API_URL}/reports/${slug}`, {
            headers: { 
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });
        res.json(response.data);
    } catch (error) {
        res.status(404).json({ error: "Denúncia não encontrada" });
    }
});

app.get('/reports/:slug', (req, res) => {
    const filePath = path.resolve(__dirname, 'public', 'pages', 'report_detail.html');
    res.sendFile(filePath);
});

app.listen(PORT, () => {
    console.log(`Node rodando em http://localhost:${PORT}`);
});