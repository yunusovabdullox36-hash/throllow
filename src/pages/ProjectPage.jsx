import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/data';

const ProjectPage = () => {
  return (
    <main className="mx-auto w-full max-w-[80%] px-4 py-8 sm:px-6">
      <div className="flex flex-wrap gap-5 justify-center">
        {projects.map((elem) => (
          <Link key={elem.id} to={`/project/${elem.id}`}>
            <div className="w-[379px]">
              <img
                src={elem.img}
                alt={elem.title}
                className="hover:opacity-75 transition cursor-pointer"
              />
            </div>
          </Link>
        ))}
      </div>
      
    </main>
  );
};

export default ProjectPage;
