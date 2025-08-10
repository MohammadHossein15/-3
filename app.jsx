import React, { useEffect, useState } from "https://esm.sh/react";
import ReactDOM from "https://esm.sh/react-dom";

function App(){
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [selected, setSelected] = useState(null)

  useEffect(()=>{
    axios.get("https://rickandmortyapi.com/api/character")
    .then(res=>{
      setData(res.data.results)
      setLoading(false)
    })
    .catch(err=>{
      setError("مشکلی پیش اومد!")
      setLoading(false)
    })
  },[])

  if(loading) return <p>در حال لود...</p>
  if(error) return <p>{error}</p>

  return (
    <div>
      <h1>کاراکترها</h1>
      <div>
        {data.map(c=>(
          <div key={c.id} className="card" onClick={()=>setSelected(c)}>
            <img src={c.image} />
            <p>{c.name}</p>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal" onClick={()=>setSelected(null)}>
          <div className="modal-content" onClick={(e)=>e.stopPropagation()}>
            <h3>{selected.name}</h3>
            <img src={selected.image} style={{width:"100%"}}/>
            <p>وضعیت: {selected.status}</p>
            <p>جنسیت: {selected.gender}</p>
            <button onClick={()=>setSelected(null)}>بستن</button>
          </div>
        </div>
      )}
    </div>
  )
}

ReactDOM.render(<App/>, document.getElementById("root"))
