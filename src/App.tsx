import { useState } from "react";
import Modal from "./Modal";

export default function App() {
  const [modal1, setModal1] = useState(false);
  const [modal2, setModal2] = useState(false);

  return (
    <div className="p-12 space-y-20">

      {/* FIRST EXAMPLE */}
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Camping Trip Summary</h1>
        <p className="text-blue-600 font-semibold">Backpack weight: 5500 g</p>

        <button
          onClick={() => {
            setModal1(true);
            setModal2(false);
          }}
          className="px-4 py-2 bg-black text-white rounded"
        >
          View Equipment
        </button>

        <Modal isOpen={modal1} onClose={() => setModal1(false)} position="center">
          <div className="space-y-4 leading-relaxed">
            <h2 className="text-xl font-bold">Equipment List</h2>
            <p>Here are the items in your backpack...</p>
            <button
              onClick={() => setModal1(false)}
              className="px-3 py-1 bg-red-500 text-white rounded"
            >
              Close
            </button>
          </div>
        </Modal>
      </div>

      {/* SECOND EXAMPLE */}
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Modaalin testaus</h1>

        <button
          onClick={() => {
            setModal2(true);
            setModal1(false);
          }}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Näytä tiedot
        </button>

        <Modal isOpen={modal2} onClose={() => setModal2(false)} position="bottom-right">
          <div className="space-y-4 leading-relaxed">
            <h2 className="text-xl font-bold text-green-600">
              Second popup with same Modal component!!!
            </h2>
            <p className="text-gray-600">
              Content changes but the Modal is the same!
            </p>
            <button
              onClick={() => setModal2(false)}
              className="px-3 py-1 bg-red-500 text-white rounded"
            >
              Close
            </button>
          </div>
        </Modal>
      </div>
    </div>
  );
}