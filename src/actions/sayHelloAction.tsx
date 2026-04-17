'use server'
export default async function sayHello(message: string){
    console.log("invoking sayHello", message);
    return (
        <div>
            <h5>Hello {message}</h5>
        </div>
    )
    
}