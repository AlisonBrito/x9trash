
const axios = require("axios");
const path = require('path');
const express = require("express");


const app = express();
const PORT = 3001;
const RAILS_API_URL =  "http://localhost:3000";

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


app.post('/reports', async(req, res) => {
    try{
        const response = await axios.post(`${RAILS_API_URL}/reports`, req.body);

        res.status(201).json(response.data);

    }catch{
        res.status(error.response?.status || 500).json(error.response?.data || { error: 'Internal Server Error' });
    }
});


app.get('/reports', async(req, res) => {
    try{
        const { page } = req.query;
        
        console.log('pagina:', page)
        console.log('O que chegou da requisição:', req);
        console.log('O que vamos devolver: ', res);

        const response = await axios.get(`${RAILS_API_URL}/reports`, {
            params: { page: page }
        });

        res.status(200).json(response.data);
    }catch(error){
        res.status(error.response?.status || 500).json(error.response?.data || { error: 'Internal Server Error' });
    }
});

app.get('/reports/:slug', async(req, res) => {
    try {
        const { slug } = req.params;
        const response = await axios.get(`${RAILS_API_URL}/reports/${slug}`);
        
        const filePath = path.resolve(__dirname, 'public', 'pages', 'report_detail.html');
        res.sendFile(filePath);
    } catch (error) {
        console.error("Erro ao buscar denúncia:", error);
        res.status(500).send("Erro interno no servidor.");
    }    
})


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})