import express from "express";
import posts from "./posts.js";


const app = express ();
const port = 3600;
app.use(express.static("public"));


app.get("/", (req, res)=>{
res.send("Server del mio blog");
})



app.get("/bacheca", (req, res) => {
  res.json({
    conteggio: posts.length,
    posts: posts
  });
});



app.listen(port, function(){
    console.log("il server è in ascolto sula porta 3600");
})