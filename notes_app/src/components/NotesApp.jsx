import React, { useContext } from 'react'
import NoteCard from './NoteCard'
import { GlobalContext } from '../globalContext/GlobalState';

function NotesApp() {
    const { notes } = useContext(GlobalContext);

    return (
        <>
            <div className='mt-2 mx-4'>
                <h1 className="text-center font-extrabold text-4xl">Notes App</h1>
                <div className='mt-4 flex flex-wrap items-center justify-between gap-4'>
                    {
                        notes.map((note, index) => <NoteCard key={index} note={note} index={index} />)
                    }
                </div>
            </div>
        </>
    )
}

export default NotesApp