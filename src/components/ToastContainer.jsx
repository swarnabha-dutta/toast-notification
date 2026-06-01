import { useState } from "react";
import "../index.css";


export default function ToastContainer() {
    const [toasts, setToasts] = useState([]);
    console.log(toasts);
    function handleClose(id) {
        
        setToasts((prevToasts) => {
            const updatedToast = prevToasts.filter((toast) => toast.id !== id);
            return updatedToast;
        });
    }
    function handleAdd(msg, type) {
        const id = new Date().getTime();
        const newToasts = [...toasts, { id: id, message: msg, type: type }];
        setToasts(newToasts);


        setTimeout(()=>handleClose(id), 5000);
    }
    return (
        <div className="container">
            <div className="toast-container">
                {toasts.map(({ id, message, type })=>{
                    return (
                        <div 
                            key={id}
                            className={`toast-text ${type}`}
                        >
                            {message } <span onClick={()=>handleClose(id)}>x</span>
                        </div>
                    )
                })
                }
            </div>
            <div className="btn-container">
                <button onClick={()=>handleAdd('Success','success Alert')}>Success Toast</button>
                <button onClick={()=>handleAdd('Info','info Alert')}>Info Toast</button>
                <button onClick={()=>handleAdd('Warning','warning Alert')}>Warning Toast</button>
                <button onClick={()=>handleAdd('Error','error Alert')}>Error Toast</button>
            </div>
        </div>
    )
}