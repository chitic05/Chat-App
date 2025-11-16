import { useState, useEffect, useRef} from 'react'
import "./App.css"

const WS_URL="ws://localhost:3000/ws"

function App() {

  const [rMessage, updateRM] = useState("");

  const socket = useRef(null);
  useEffect(() => {

    // Create a new WebSocket connection
    const ws = new WebSocket(WS_URL);
    socket.current = ws;

    // --- Event Handlers ---

    ws.onopen = () => {
      console.log('WebSocket connected');
    };

    ws.onmessage = (event) => {
      console.log('Message from server: ', event.data);
      // Add the new message to our state
      updateRM(event.data);
    };

    ws.onerror = (error) => {
      console.error('WebSocket error: ', error);
    };

    ws.onclose = () => {
      console.log('WebSocket disconnected');
      socket.current = null; // Clear the ref
    };

    // --- Cleanup Function ---
    // This function will be called when the component unmounts
    return () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.close();
      }
      socket.current = null;
    };
  }, []); // Empty dependency array means this runs once on mount

  const [msg, setMsg] = useState("");

  function send(){
    const newMsg = document.getElementById("msg").value;
    if(newMsg!==""){
      socket.current.send(newMsg);
    }
    document.getElementById("msg").value="";
  }

  return (
    <>
      <div className='lava'>
        <input id="msg" type="text" placeholder="Type"/>
        <button onClick={send}>SEND</button>
      </div>
        <p>{rMessage}</p>
    </>
  )
}

export default App
