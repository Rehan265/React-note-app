import React, { useContext } from 'react'
import { GlobalContext } from '../globalContext/GlobalState';

function NoteCard({ note, index }) {
    const { deleteNote , openDialogForUpdate } = useContext(GlobalContext);

    return (
        <div className="w-72 bg-white shadow-lg rounded-xl p-4 border border-gray-200 hover:scale-105 duration-300">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">{note?.title}</h2>
            <p className="text-gray-600 mb-4">
                {note?.content}
            </p>
            <div className="flex gap-3">
                <button
                    onClick={() => deleteNote(index)}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow-md transition duration-200">
                    Delete
                </button>
                <button onClick={()=>openDialogForUpdate(note)} className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md transition duration-200">
                    Show More
                </button>
            </div>
        </div>
    )
}

export default NoteCard