import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaClipboardCheck, FaPlane, FaShip, FaTruck, FaUserCog, FaWarehouse } from 'react-icons/fa';

const Params3 = () => {
  const navigate = useNavigate();

  return (
    <div>
      <section className="px-4 py-12 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex border-l-4 border-[#ffb629] bg-[#f8f8f8] px-3 py-1 text-[11px] font-medium text-slate-700">
            What We Do
          </p>
          <h1 className="mt-4 text-3xl font-semibold text-[#1c2551] sm:text-4xl">
            Our Logistics Services
          </h1>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          <button
            type="button"
            onClick={() => navigate('/service/sea-transport')}
            className="flex cursor-pointer items-start gap-4 text-left transition hover:-translate-y-1"
          >
            <span className="flex h-14 w-14 items-center justify-center text-3xl text-[#1c2551]">
              <FaShip />
            </span>
            <span>
              <h3 className="text-lg font-semibold text-slate-500">Sea Transport Services</h3>
              <p className="mt-2 max-w-[220px] text-sm leading-6 text-slate-500">
                Following the quality of our service thus having gained trust of our many clients.
              </p>
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/service/warehousing')}
            className="flex cursor-pointer items-start gap-4 text-left transition hover:-translate-y-1"
          >
            <span className="flex h-14 w-14 items-center justify-center text-3xl text-[#1c2551]">
              <FaWarehouse />
            </span>
            <span>
              <h3 className="text-lg font-semibold text-[#1c2551]">Warehousing Services</h3>
              <p className="mt-2 max-w-[220px] text-sm leading-6 text-slate-500">
                Following the quality of our service thus having gained trust of our many clients.
              </p>
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/service/air-freight')}
            className="flex cursor-pointer items-start gap-4 text-left transition hover:-translate-y-1"
          >
            <span className="flex h-14 w-14 items-center justify-center text-3xl text-[#1c2551]">
              <FaPlane />
            </span>
            <span>
              <h3 className="text-lg font-semibold text-[#1c2551]">Air Fright Services</h3>
              <p className="mt-2 max-w-[220px] text-sm leading-6 text-slate-500">
                Following the quality of our service thus having gained trust of our many clients.
              </p>
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/service/project')}
            className="flex cursor-pointer items-start gap-4 text-left transition hover:-translate-y-1"
          >
            <span className="flex h-14 w-14 items-center justify-center text-3xl text-[#1c2551]">
              <FaClipboardCheck />
            </span>
            <span>
              <h3 className="text-lg font-semibold text-[#1c2551]">Project & Exhibition</h3>
              <p className="mt-2 max-w-[220px] text-sm leading-6 text-slate-500">
                Following the quality of our service thus having gained trust of our many clients.
              </p>
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/service/local-shipping')}
            className="flex cursor-pointer items-start gap-4 text-left transition hover:-translate-y-1"
          >
            <span className="flex h-14 w-14 items-center justify-center text-3xl text-[#1c2551]">
              <FaTruck />
            </span>
            <span>
              <h3 className="text-lg font-semibold text-[#1c2551]">Local Shipping Services</h3>
              <p className="mt-2 max-w-[220px] text-sm leading-6 text-slate-500">
                Following the quality of our service thus having gained trust of our many clients.
              </p>
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/service/custom')}
            className="flex cursor-pointer items-start gap-4 text-left transition hover:-translate-y-1"
          >
            <span className="flex h-14 w-14 items-center justify-center text-3xl text-[#1c2551]">
              <FaUserCog />
            </span>
            <span>
              <h3 className="text-lg font-semibold text-[#1c2551]">Customer Clearance</h3>
              <p className="mt-2 max-w-[220px] text-sm leading-6 text-slate-500">
                Following the quality of our service thus having gained trust of our many clients.
              </p>
            </span>
          </button>
        </div>

        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/project')}
            className="bg-[#1c2551] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#10183f]"
          >
            More Works
          </button>
        </div>
      </section>
    </div>
  );
};

export default Params3;

