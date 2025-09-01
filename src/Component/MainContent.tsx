import React, { useEffect, useState } from "react";
import Card, { type CardProps } from "./Card";
import axios from "axios";

const MainContent: React.FC = () => {
  const [data, setData] = useState<CardProps[]>([]);

  const [modal, setModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState<CardProps | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const reponse = await axios.get("http://localhost:2006/api/get-all");
        setData(reponse.data.data);
      } catch (error) {
        console.log(error, "An error occurred");
      }
    };
    fetchUser();
  }, []);
  const handleModal = (id: number) => {
    const findCard = data.find((e) => e.id === id);
    console.log("i have been clicked", data);
    if (findCard) {
      setSelectedCard(findCard);
      setModal(true);
    } else {
      return null;
    }
  };

  const searchItem = data.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center justify-center w-full h-screen gap-6 my-10">
      <input
        type="search"
        placeholder="search"
        className="border border-gray-300 rounded-md p-2"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex flex-wrap items-center justify-center w-full h-auto min-h-[400px] gap-6 my-10">
        {searchItem.length > 0 ? (
          searchItem.map((e: CardProps) => (
            <Card
              id={e.id}
              name={e.name}
              email={e.email}
              handleModal={handleModal}
            />
          ))
        ) : (
          <p>No result found</p>
        )}
      </div>
      {modal && selectedCard && (
        <div
          className="h-screen w-full flex items-center justify-center backdrop-blur fixed inset-0 bg-opacity-50"
          onClick={() => setModal(false)}
        >
          <div className="w-[350px] min-h-[500px]  h-auto text-[white] rounded-[12px]  bg-[#6D0747] flex flex-col shadow-2xl px-7 justify-center gap-3.5 transition-transform duration-300 scale-100 opacity-100 cursor-pointer">
            <h2 className="font-semibold text-[25px] mb-2">User Details</h2>

            <p className="flex gap-4 ">
              FullName:{" "}
              <span className="text-[18px] font-semibold">
                {selectedCard.name}
              </span>
            </p>

            <p className="flex gap-4">
              Email:{" "}
              <span className="text-[18px] font-semibold">
                {selectedCard.email}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainContent;
