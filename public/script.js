const q=document.getElementById("userInput")
const out=document.getElementById("out")
const st=document.getElementById("st")
function typeWrite(txt){
    out.textContent=""
    let i=0
    const t=txt || ""
    const iv=setInterval(() =>{
        out.textContent+=t.charAt(i)
        i++
        if(i>=t.length) clearInterval(iv)
    },10)
}
async function ask(){
    const prompt=(q.value||"").trim()
    if(!prompt)
    {
        st.textContent="Please enter a prompt"
        return
    }
    st.textContent="Fetching..."
    out.textContent=""
    try
    {
        const res=await fetch("/ask",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({prompt}), 
        })
        if(!res.ok) throw new Error("network error "+res.status)
        const data=await res.json()
        typeWrite(data.response || "no answer")
        st.textContent="Done"
    }
    catch(e)
    {
        st.textContent="could not connect to ollama"
        out.textContent=e.message
    }
}
document.getElementById("ask").onclick=ask
document.getElementById("clear").onclick=()=>{
    q.value=""
    out.textContent=""
    st.textContent=""
}