import React, { useRef } from "react";

const ViewProject = ({ projects,clearTask,currProjectId,addTask, deleteProject }) => {
  const taskRef = useRef(null);

  const currProject = projects.filter(project=>project._id===currProjectId)[0];

  // console.log(currProject)
  return (
    <div className="mt-20 max-w-150">
      <div className="flex justify-between gap-5 font-medium">
        <h1 className="text-3xl text-stone-700 font-bold">
          {currProject?.title}
        </h1>
        <button
          onClick={() => deleteProject(currProject?._id)}
          className="bg-red-500 text-white px-5 py-2 rounded-xl cursor-pointer"
        >
          Delete
        </button>
      </div>
      <div className="border-b-2 pb-5 border-gray-400">
        <p className="text-gray-400 font-medium">{currProject?.date}</p>
        <p className="mt-7">{currProject?.description}</p>
      </div>
      <div className="mt-5">
        <h1 className="text-xl mb-2 text-stone-700 font-bold">Tasks</h1>
        <div className="flex gap-2 justify-between">
          <input
            ref={taskRef}
            type="text"
            className="bg-gray-200 w-full py-2 px-3 border-b-2 border-gray-500"
          />
          <button
            onClick={()=>{addTask(taskRef.current.value),taskRef.current.value=""}}
            className="w-25 bg-amber-300 rounded-xl cursor-pointer font-semibold"
          >
            Add Task
          </button>
        </div>
      </div>
      <div className="mt-10">
        { currProject.tasks.length!==0 ?currProject.tasks.map((task, i) => {
          return (
            <div
              key={i}
              className="bg-gray-100 py-4 flex w-full justify-between px-3"
            >
              <p className="text-gray-800 font-medium  ">{task}</p>
              <button onClick={()=>clearTask(i)} className="w-25 cursor-pointer text-black font-medium">
                clear
              </button>
            </div>
          );
        }) : <div>Please Define the Task</div>}
      </div>
    </div>
  );
};

export default ViewProject;
