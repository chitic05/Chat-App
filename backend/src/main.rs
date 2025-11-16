use std::sync::{Arc, Mutex};
use std::collections::HashMap;
use axum::{
    Router,
    routing::{get},
    extract::{
        Query, State,
        ws::{Message, WebSocket, WebSocketUpgrade},
    },
    response::IntoResponse,
};
use tokio::sync::broadcast;
use serde::Deserialize;

use futures_util::{
    stream::StreamExt,
    sink::SinkExt,
};

#[derive(Deserialize)]
struct RoomParams{
    room_id: String,
}

type Rooms = Arc<Mutex<HashMap<String, broadcast::Sender<String>>>>;

// ---------- WebSocket --------------
async fn ws_upgrade
    (ws: WebSocketUpgrade,
     Query(params): Query<RoomParams>,
     State(rooms): State<Rooms>
    ) -> impl IntoResponse{
    let room_id = params.room_id;
    println!("Solicitare de conectare WebSocket pentru camera: {}", room_id);
    
    ws.on_upgrade(move |socket| ws_handle(socket,room_id, rooms.clone()))
}

async fn ws_handle(
    socket: WebSocket,
    room_id: String, // <-- You keep this
    rooms_data: Rooms) {
    let tx = {
        let mut rooms = rooms_data.lock().unwrap();
        
        // THE FIX:
        // Pass a *clone* of room_id to entry.
        // You still own the original `room_id`.
        rooms.entry(room_id.clone()) 
             .or_insert_with(|| {
                println!("Creating new room: {}", room_id); // This now works!
                let (tx, _rx) = broadcast::channel(100);
                tx
             }).clone()
    };
    // ...
    // And this would also work now:
    println!("Client successfully joined room {}", room_id);

    let mut rx = tx.subscribe();

    //split the socket
    let (mut socket_sender, mut socket_receiver) = socket.split();

    loop {
    tokio::select! {
        // ---- Branch 1: WebSocket receives a message ----
        msg = socket_receiver.next() => {
            match msg {
                Some(Ok(Message::Text(t))) => {
                    println!("Received text: {}", t);
                    let _ = tx.send(t.clone().to_string());
                }
                Some(Ok(Message::Close(_))) => {
                    println!("Client disconnected");
                    break;
                }
                Some(Ok(_)) => {}       // Ignore binary/ping/pong
                Some(Err(e)) => {
                    println!("WebSocket error: {:?}", e);
                    break;
                }
                None => {
                    println!("WebSocket stream ended");
                    break;
                }
            }
        }

        // ---- Branch 2: Broadcast sends a message ----
        msg = rx.recv() => {
            match msg {
                Ok(text) => {
                    if socket_sender.send(Message::Text(text.into())).await.is_err() {
                        break;
                    }
                }
                Err(_) => {
                    // Sender dropped or channel closed
                    break;
                }
            }
        }

        // ---- Branch 3: Nothing left to do ----
        else => {
            println!("All channels closed. Client disconnecting.");
            break;
        }
    }
}
}

// ---------- Setup --------------
#[tokio::main]
async fn main() {
    
    let rooms: Rooms = Arc::new(Mutex::new(HashMap::new()));

    let app = Router::new()
        .route("/ws", get(ws_upgrade)).with_state(rooms);

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
