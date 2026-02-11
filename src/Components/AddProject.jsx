import React, { useState } from "react";

const AddProject = ({ setRightSidePage,_idRef, setProjects }) => {
  const [project, setProject] = useState({
    title: "",
    description: "",
    date: "",
  });

  const [error, setError] = useState(false);

  const projectValueHandler = (e) => {
    const { name, value } = e.target;
    setProject((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = () => {
    if (
      project.title.trim().length === 0 ||
      project.description.trim().length === 0 ||
      project.date.trim().length === 0
    ) {
      setError(true);
      return;
    }
    // console.log(project)
    setProjects((prev) => {
      let newProject = new createProject(project.title.trim(),project.description.trim(),project.date.trim());
      return [...prev, newProject];
    });
    setRightSidePage("create");
  };

  function createProject(title, description, date) {
    _idRef.current+=1;
    return {
      _id: _idRef.current,
      title,
      description,
      date,
      tasks: [],
    };
  }

  return (
    <div className="mt-20 mx-auto max-w-150">
      <div className="flex justify-end gap-5 font-medium">
        <button
          onClick={() => setRightSidePage("create")}
          className="cursor-pointer"
        >
          Cancel
        </button>
        <button
          onClick={submitHandler}
          className="bg-stone-950 text-white px-5 py-2 rounded-xl cursor-pointer"
        >
          Save
        </button>
      </div>
      {error && (
        <div className="text-red-500">Please Fill the All the Detail</div>
      )}
      <div>
        <label>
          <p className="text-gray-700 font-semibold my-2 mt-5">TITLE</p>
          <input
            type="text"
            onChange={projectValueHandler}
            value={project.title}
            name="title"
            className="bg-gray-200 w-full py-2 px-3 border-b-2 border-gray-500"
          />
        </label>

        <label>
          <p className="text-gray-700 font-semibold my-2 mt-5">DESCRIPTION</p>
          <textarea
            name="description"
            onChange={projectValueHandler}
            value={project.description}
            className="bg-gray-200 w-full py-2 px-3 border-b-2 border-gray-500"
          ></textarea>
        </label>

        <label>
          <p className="text-gray-700 font-semibold my-2 mt-5">DUE DATE</p>
          <input
            type="date"
            name="date"
            onChange={projectValueHandler}
            value={project.date}
            className="bg-gray-200 w-full py-2 px-3 border-b-2 border-gray-500"
          />
        </label>
      </div>
    </div>
  );
};

export default AddProject;
