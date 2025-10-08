const express = require('express');
const cors = require('cors');  //CORS middleware importálása
const app = express();
const port = 3000;

app.use(express.json()); //Middleware a JSON kezelésére
app.use(cors()); //Middleware a CORS kezelésére

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.post('/api/calculate', (req, res) => { 
    const { num1, num2, operator } = req.body; //A klienstől ékezp adatok elérése

    //Ellenőízzük, hogy mind a két szám létezik e és szám típusú e
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        return res.status(400).json({ error: "Mindkét bemeneti értéknek számnak kell lennie!" });
    }

    //Számolási logika
    let result;
    if (operator == "add") {
        result = num1 + num2;
    }
    else if (operator == "subtract") {
        result = num1 - num2;
    }
    else{
        return res.status(400).json({ message: "Érvénytelen művelet" });
    }
    res.json({message: 'A kiszámolt eredmény:',result}); //Eredmény visszaküldése JSON formátumban
});

app.listen(port, () => {
  console.log(`A szerver figyel a ${port}-as porton!`);
});