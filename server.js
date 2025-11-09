const express=require("express")
const cors=require("cors")
const path=require("path")
const Stream = require("stream")
const app=express()
const PORT=process.env.PORT||3000
const OLLAMA="http://127.0.0.1:11434/api/generate"
const MODEL="mistral"
app.use(cors())
app.use(express.json())
app.use(express.static(path.join(__dirname,"public")))
app.post("/ask",async(req,res)=>{
    try
    {
        const prompt=(req.body.prompt||"").toString()
        if(!prompt) return res.status(400).json({error:"Missing prompt"})
        const response=await fetch(OLLAMA,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({model:MODEL,prompt,stream:false}),
        })
        if(!response.ok){
            const txt=await response.text()
            console.error("ollama error",txt)
            return res.status(502).json({error:"Ollama Failed ",detail:txt})
        }
        const data=await response.json()
        res.json({response:data.response||"No response from model"})
    }
    catch(err)
    {
        console.error("server error",err.message)
        res.status(500).json({error:"Failed to connect to Ollama",detail:err.message})
    }
})

app.listen(PORT,() =>{
    console.log(`Server running on port ${PORT}`)
    console.log(`Make sure Ollama is running and ${MODEL} model is installed`)
})