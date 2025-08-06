const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const allowedOrigins = [
    'https://ai-email-sender-xi.vercel.app',
    'http://localhost:3000' // Optional: for local testing
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    }
}));

app.use(bodyParser.json());

// OpenAI setup
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});




const { Resend } = require('resend');
const resend = new Resend(process.env.RESEND_API_KEY);

app.post('/generate-email', async (req, res) => {
    const { prompt } = req.body;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'user',
                    content: `Generate a professional email based on the following input:\n\n"${prompt}".\n\nRespond ONLY in JSON format like this:\n{"subject": "Email subject here", "body": "HTML body content here"}`,
                },
            ],
        });

        const raw = response.choices[0].message.content;

        // Try to extract JSON using regex
        const jsonMatch = raw.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error("No JSON found in response");
        }

        const parsed = JSON.parse(jsonMatch[0]);

        res.json({
            subject: parsed.subject,
            body: parsed.body,
        });
    } catch (err) {
        console.error('Error generating email:', err);
        res.status(500).json({ error: 'Email generation failed', detail: err.message });
    }
});



app.post('/send-email', async (req, res) => {
    const { to, subject, body } = req.body;

    try {
        const response = await resend.emails.send({
            from: `AI Email Sender <${process.env.RESEND_FROM_EMAIL}>`,
            to, // array or string
            subject,
            html: body,
        });

        res.json({ message: 'Email sent successfully', id: response.id });
    } catch (err) {
        console.error('Error sending email:', err?.response?.data || err.message || err);
        res.status(500).json({ error: 'Failed to send email' });
    }
});



app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
