import express from 'express'



const server = express();
const PORT = 3000;



server.get('/',(req,res)=>{

    res.end("Test CI")
})



// serveur en ecoute
server.listen(PORT, () => {
    console.log(`Serveur API demarrer sur http://localhost:${PORT}`);
});