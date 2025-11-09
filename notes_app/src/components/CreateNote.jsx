import { useContext } from "react";
import { GlobalContext } from "../globalContext/GlobalState";

export default function CreateModal() {
    const { setShowModal, title, setTitle, content, setContent, saveNote, editNote, updateNote } = useContext(GlobalContext);


    return (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex justify-center items-center p-4">
            <div className="bg-white w-96 p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">{editNote ? "Update" : "Create"} Item</h2>

                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-1">Title</label>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        type="text"
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter title"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-1">Description</label>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter description"
                        rows="3"
                    ></textarea>
                </div>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={() => setShowModal(false)}
                        className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-md transition duration-200"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => editNote ? updateNote(editNote) : saveNote()}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition duration-200"
                    >
                        {editNote ? "Update" : "Save"}
                    </button>
                </div>
            </div>
        </div>
    );
}
