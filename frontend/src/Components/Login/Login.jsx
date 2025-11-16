import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
export default function Login(){

    const [username,setUsername] = useState("");
    const [room, setRoom] = useState("");
    const navigate = useNavigate();
    function handleRoom(newRoom){
        const regex = /^[0-9]*$/;
        if(regex.test(newRoom)){
            setRoom(newRoom);
        }
    }

    function continueButton(){
        if(username !== "" && room !== ""){
            console.log(username, room);
           navigate("/room/"+room);
        }else{
            alert("Complete both fields!");
        }
    }

    return(
        <div className="min-h-screen flex flex-col justify-center items-center bg-blue-800">
            
            <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col gap-4 w-80">
                
                <input 
                    type="text" 
                    placeholder="Enter your username"
                    className="p-2 border border-gray-300  rounded" 

                    value={username}
                    onChange={(e) => {setUsername(e.target.value)}}
                />
                
                <input 
                    type="text"
                    inputMode="numeric" // Ajută pe mobil să afișeze tastatura numerică
                    placeholder="Enter room number"
                    className="p-2 border border-gray-300 rounded"

                    value={room}
                    onChange={(e) => handleRoom(e.target.value)}
                />
                
                <button 
                onClick={continueButton}
                className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Continue
                </button>
            </div>
        </div>
    )
}