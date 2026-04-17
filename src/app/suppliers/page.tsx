'use client'

import sayHello from "@/actions/sayHelloAction";
import { JSX, useRef, useState } from "react"

export default function SuppliersPage(){
    const messageInputRef = useRef<HTMLInputElement>(null);
    const [messageResult, setMessageResult] = useState<JSX.Element>();
    async function handleClick(){
        //alert("Hello" + messageInputRef.current?.value);
        const value = messageInputRef.current?.value;
        if(value){
            const result = await sayHello(value);
            setMessageResult(result);
        }
    }
    return (
        <div>
            <h3>Suppliers</h3>
            <div>
                <input ref={messageInputRef} className="form-control" type="text" placeholder="message" />
            </div>
            <div>
                <button className="btn btn-info" onClick={handleClick}>Fetch Message</button>
            </div>
            <div>{messageResult}</div>
        </div>
    )
}