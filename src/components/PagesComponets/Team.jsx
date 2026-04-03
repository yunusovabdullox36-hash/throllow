import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTeam } from '../../store/slices/teamSlice'
import { FaTwitter, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const names = ["Jessca Arow", "Kathleen Smith", "Rebecca Tylor", "Ria Jackson", "Kane William", "Lisara Tylor"];
const roles = ["Warehouse Head", "Transport Manager", "Cargo Head", "Operational Head", "Country Head", "Finance Manager"];

const Team = () => {
    const dispatch = useDispatch()
    const { members, loading, error } = useSelector((state) => state.team);
    console.log(members);
    
    useEffect(() => {
        dispatch(fetchTeam());
    }, [dispatch]);

    if (loading) return <p className="text-center py-20">Yuklanmoqda...</p>;
    if (error) return <p className="text-center py-20 text-red-500">{error}</p>;
    return (
        <div>
            <div className="bg-gray-100 py-16 px-6">

                <div className="text-center mb-10">
                    <p className="text-sm border-l-4 border-yellow-400 pl-2 inline-block text-gray-500 mb-2">The Transporters</p>
                    <h2 className="text-3xl font-bold text-[#1a2340]">Meet Expert Team</h2>
                </div>

                <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {members.map((member, i) => (
                        <div key={i} className="rounded overflow-hidden">

                            <div className="relative">
                                <img src={member.picture.large} alt={names[i]} className="w-full h-64 object-cover" />
                                <div className="absolute bottom-3 right-3 bg-yellow-400 flex gap-2 px-3 py-2 rounded">
                                    <a target='blank' href={member.email}><FaTwitter className="text-[#1a2340] text-sm cursor-pointer" /></a>
                                    <a target='blank' href={member.email}><FaFacebook className="text-[#1a2340] text-sm cursor-pointer" /></a>
                                    <a target='blank' href={member.email}><FaInstagram className="text-[#1a2340] text-sm cursor-pointer" /></a>
                                </div>
                            </div>

                            <div className="bg-[#1a2340] px-4 py-3">
                                <p className="text-white font-semibold text-sm">{names[i]}</p>
                                <p className="text-gray-400 text-xs">{roles[i]}</p>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Team
