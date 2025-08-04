import { useEffect, useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css"
import Header from './Header'
import Note from './Note'

const App = () => {
  const [messages, setMessages] = useState([])
  useEffect(()=>{
    if(localStorage.getItem("mymsgs")!=null)
    setMessages(JSON.parse(localStorage.getItem("mymsgs")))
  },[])

  return (
    <>
      <Header />
      <input type="text" className='form-control m-1' id="txtMessage" />
      <input
        type="button"
        className='btn btn-primary m-1'
        value="Add" 
        onClick={e => {
          let txtMessage = document.querySelector("#txtMessage")
          let arr = [...messages]
          arr.push(txtMessage.value)
          setMessages(arr)
          localStorage.setItem("mymsgs",JSON.stringify(arr))
        }}
      />
      <div className='container'>
        {
          messages.map((message, index) => <Note msg={message} index={index} setMessages={setMessages}/>)
        }
      </div>
    </>
  )
}

export default App
