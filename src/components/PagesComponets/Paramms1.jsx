import React from 'react';
import { useParams } from 'react-router-dom';
import { projects } from '../../data/data';

const Paramms1 = () => {
    const { id } = useParams();

    const project = projects.find((item) => item.id === Number(id));

    if (!project) {
        return <h1>Project topilmadi</h1>;
    }

    return (
        <div className="max-w-[80%] mx-auto px-6 py-16">

            {/* Top Section */}
            <div className="flex gap-10 mb-16">
                <img
                    src={project.img}
                    className="w-1/2 h-64 object-cover rounded shrink-0"
                />
                <div>
                    <h2 className="text-xl font-bold text-[#1a2340] mb-6">Project Details</h2>
                    <table className="text-sm w-full">
                        <tbody>
                            <tr className="border-b border-gray-100">
                                <td className="text-gray-400 py-2 pr-4 w-28">Customer</td>
                                <td className="text-gray-300 pr-2">:</td>
                                <td className="text-[#1a2340] py-2 font-medium">David Warner</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                                <td className="text-gray-400 py-2 pr-4">Category</td>
                                <td className="text-gray-300 pr-2">:</td>
                                <td className="text-[#1a2340] py-2 font-medium">Warehouse Transportaion</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                                <td className="text-gray-400 py-2 pr-4">Date</td>
                                <td className="text-gray-300 pr-2">:</td>
                                <td className="text-[#1a2340] py-2 font-medium">12 December, 2022</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                                <td className="text-gray-400 py-2 pr-4">Status</td>
                                <td className="text-gray-300 pr-2">:</td>
                                <td className="text-gray-[#1a2340] py-2 font-medium">Completed</td>
                            </tr>
                            <tr>
                                <td className="text-gray-400 py-2 pr-4">Tags</td>
                                <td className="text-gray-300 pr-2">:</td>
                                <td className="text-[#1a2340] py-2 font-medium">Life Style Travel . Best Delivery</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Warehouse Transportation */}
            <div className="mb-12">
                <h2 className="text-2xl font-bold text-[#1a2340] mb-4">Wharehouse Transportation</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    Duis semper lacus lorem ipsum, aliquam leo quis, porttitor leo. Etiam laoreet dapibus lorem vel porttitor. Nulla semper elit non feugiat tempus pharetra at quam id elit hendrerit semper feugiat id nunc. Morbi quis justo velit. Duis semper lacus scelerisque, aliquam leo quis, porttitor leo. Featus luctus ex, pretium efficitur, scepit leo, feautus velit id. Feugiat adipiscing scepit vitae sollicitudin pharet entruje in sed orci. Maecenas nibh dolor malesuada sagittis accumsan ipsum. Pellentesque a libros lift css sque, dec rhado oc nunc posuere.
                </p>

                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <span className="text-gray-400 text-lg">→</span>
                        <p className="text-gray-600 text-sm">National Customer Service Center – 24 hours a day.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-gray-400 text-lg">→</span>
                        <p className="text-gray-600 text-sm">Online shipping navigator lets you quote, book, and track shipments</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-gray-400 text-lg">→</span>
                        <p className="text-gray-600 text-sm">Your Logistics Needs Are At The Heart Of Our Business</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-gray-400 text-lg">→</span>
                        <p className="text-gray-600 text-sm">Very careful handling of valuable goods</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-gray-400 text-lg">→</span>
                        <p className="text-gray-600 text-sm">Time saving and convenient transportation services in your area</p>
                    </div>
                </div>
            </div>

            {/* Our Project Transportation */}
            <div>
                <h2 className="text-2xl font-bold text-[#1a2340] mb-4">Our Project Transportation</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                    Duis semper lacus lorem ipsum, aliquam leo quis, porttitor leo. Etiam laoreet dapibus lorem vel porttitor. Nulla semper elit non feugiat tempus pharetra at quam id elit hendrerit semper feugiat id nunc. Morbi quis justo velit. Duis semper lacus scelerisque, aliquam leo quis, porttitor leo. Featus luctus ex, pretium efficitur, scepit leo, feautus velit id. Feugiat adipiscing scepit vitae sollicitudin pharet entruje in sed orci. Maecenas nibh dolor malesuada sagittis accumsan ipsum. Pellentesque a libros lift css sque, dec rhado oc nunc posuere.
                </p>

                {/* Video placeholder */}
                <div className=" w-full rounded ">
                    <iframe width="830" height="560" src="https://www.youtube.com/embed/wQMx7wc4jh8?si=TGbtrovIc0Wyn4-s" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                </div>
            </div>

        </div>
    );
};

export default Paramms1;
