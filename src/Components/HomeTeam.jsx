import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTeam } from "../Store/TeamSlice";

const HomeTeam = () => {
  const dispatch = useDispatch();

  const { team, loading, error } = useSelector((state) => state.team);

  useEffect(() => {
    dispatch(fetchTeam());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="div mt-30">
<div className="container w-[85%] mx-auto">
  <div className="text-center mb-10">
      <p className="text-[#FDAF3B] text-sm font-semibold tracking-widest uppercase mb-2">
        The Transporters
      </p>
      <h2 className="text-[#1C1F35] text-4xl font-bold">Meet Expert Team</h2>
    </div>
    <div className="flex flex-wrap items-center justify-center gap-5">
      { team && team.slice(0,3).map((e) => (
        <div key={e.id}>
           <div className="w-[300px] h-[560px] ">
 
      <img
        src={e.avatar}
        alt={e.name}
        className="w-full h-72 object-cover"
      />
 
      <div className="bg-[#1C1F35] px-5 py-4">
        <h3 className="text-white font-semibold text-base">{e.name}</h3>
        <p className="text-gray-400 text-sm">{e.position}</p>
      </div>
 
    </div>
        </div>
      ))}
    </div>
</div>
    </div>
  );
};

export default HomeTeam;