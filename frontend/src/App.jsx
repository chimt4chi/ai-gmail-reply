import { useState } from "react"
import axios from "axios"

function App() {

  const [email, setEmail] = useState("")
  const [tone, setTone] = useState("formal")
  const [reply, setReply] = useState("")
  const [error, setError] = useState("")

  const generateReply = async () => {

    const res = await axios.post("http://localhost:5000/generate-reply", {
      email,
      tone
    })
    
    setError(res.error.message)

    setReply(res.data.reply)
  }

  return (
    <div style={{ padding: "40px" }}>

      <h2>AI Email Reply Generator</h2>

      <textarea
        rows="6"
        placeholder="Paste email here"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br/><br/>

      <select onChange={(e)=>setTone(e.target.value)}>
        <option value="formal">Formal</option>
        <option value="friendly">Friendly</option>
        <option value="short">Short</option>
      </select>

      <br/><br/>

      <button onClick={generateReply}>
        Generate Reply
      </button>

      <h3>AI Reply</h3>
      <p>{reply}</p>

      <span>{error}</span>

    </div>
  )
}

export default App