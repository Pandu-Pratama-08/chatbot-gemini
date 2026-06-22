const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const { GoogleGenAI } = require('@google/genai');


dotenv.config();

const app = express();
const port = process.env.PORT || 3000;


const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.get('/', (req, res) => {
   res.render('index');
});


app.post('/api/chat', async (req, res) => {
   const { message } = req.body;

   if (!message) {
      return res.status(400).json({ error: 'Pesan tidak boleh kosong' });
   }

   try {

      const response = await ai.models.generateContent({
         model: 'gemini-1.5-flash',
         contents: message,
      });

      const reply = response.text;
      res.json({ reply });
   } catch (error) {
      console.error('Error AI:', error);
      res.status(500).json({ error: 'Gagal mendapatkan respon dari AI' });
   }
});


app.listen(port, () => {
   console.log(`Server running on http://localhost:${port}`);
});