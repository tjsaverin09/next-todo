'use client'

import { db } from "@/firebase"
import { onSnapshot, collection } from "firebase/firestore"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function TodoList() {

    const [todos, setTodos] = useState([])

    useEffect(() => {
        
        //the onSnapshot function is a listener, it listens for any change in the collection
        const unsubscribe = onSnapshot(collection(db, "todos"), (snapshot) => {
            setTodos(snapshot.docs.map(doc => {
               return {
                    id: doc.id,
                    title: doc.data().title,
                    detail: doc.data().detail
               } 
            }))
        })

        //this stops the onSnapshot from listening to free up resources used by the computer
        return unsubscribe

    }, [])

    return (
        <>
        <div>
            <h1>Todos</h1>
            <ul className="todoList">
                {todos.map(todo => {
                    return (
                    <Link key={todo.id} href={"/todo/" + todo.id} >
                      <li className="listItem">{todo.title}</li>
                    </Link>
                    )
                })}
                <li className="listItem">Todo 1</li>
                <li className="listItem">Todo 2</li>
                <li className="listItem">Todo 3</li>
            </ul>
        </div>
        </>
    )
}