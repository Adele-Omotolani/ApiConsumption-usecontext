import React from "react";

export interface CardProps {
  id: number;
  name: string;
  email: string;
  handleModal: (id: number) => void;
}

const Card: React.FC<CardProps> = ({ id, name, email, handleModal }) => {
  return (
    <div
      className="w-[350px] min-h-[250px]  h-auto text-[white] rounded-[12px]  bg-[#6D0747] flex flex-col shadow-2xl px-7 justify-center gap-3.5 transition-transform duration-300 scale-100 opacity-100 cursor-pointer"
      onClick={() => handleModal(id)}
    >
      <h2 className="font-semibold text-[25px] mb-2">User Details</h2>

      <p className="flex gap-4 ">
        FullName: <span className="text-[18px] font-semibold">{name}</span>
      </p>

      <p className="flex gap-4">
        Email: <span className="text-[18px] font-semibold">{email}</span>
      </p>
    </div>
  );
};

export default Card;
