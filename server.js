import express from 'express';
import cron from 'node-cron';
import {LCS,EditDistance} from './utils.js';

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());


app.get('/api',(req,res)=>{ 
    res.json({"test": "success"});
})
app.post('/api/LCS', (req, res) => {
    try {
        const data = req.body;
        
        const ans = LCS(data.s1,data.s2,data.s1.length,data.s2.length);
        res.status(200).json({ message: 'Success', ans });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});



app.get('/api/EditDistance', (req,res)=>{ 
    try{ 
        const data = req.query;
        const ans = EditDistance(data.s1,data.s2,data.s1.length,data.s2.length);

        res.status(200).json({message: 'Success',ans});
    }catch(error){ 
        res.status(500).json({error: error.message});
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});



