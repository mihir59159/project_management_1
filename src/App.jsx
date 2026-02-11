import React, { useRef, useState } from "react";
import SideBar from "./Components/SideBar";
import AddProject from "./Components/AddProject";
import CreateProject from "./Components/CreateProject";
import ViewProject from "./Components/ViewProject";

const App = () => {
  const _idRef = useRef(3);
  const [rightSidePage, setRightSidePage] = useState("create"); // view create add
  const [projects, setProjects] = useState([
    {
      _id: 1,
      title: "Hello World",
      description: "Nothing are changes",
      date: "2025-12-12",
      tasks: ["Go to Park", "Complete the work"],
    },
    {
      _id: 2,
      title: "OutSide the World",
      description: "making better application",
      date: "20225-12-12",
      tasks: ["Go to Hotel", "Go To Office"],
    },
  ]);
  const [currProjectId, setCurrProjectId] = useState(null);

  const deleteProject = (_id) => {
    setProjects((prev) => {
      return prev.filter((pro) => pro._id !== _id);
    });
    setRightSidePage("create");
  };

  const addTask = (taskInput) => {
    setProjects((prev) => {
      return prev.map((project) =>
        project._id === currProjectId
          ? { ...project, tasks: [...project.tasks, taskInput] }
          : project
      );
    });
  };

  const clearTask = (taskId) => {
    setProjects((prev) => {
      return prev.map((project) =>
        project._id === currProjectId
          ? { ...project, tasks: project.tasks.filter((_,_id)=>_id!==taskId) }
          : project
      );
    });
  };

  // console.log(projects);

  return (
    <main className="bg-white w-screen h-screen flex">
      <SideBar
        projects={projects}
        setRightSidePage={setRightSidePage}
        setCurrProjectId={setCurrProjectId}
      />
      <div className="w-full p-10 overflow-y-auto">
        {rightSidePage === "create" && (
          <CreateProject setRightSidePage={setRightSidePage} />
        )}
        {rightSidePage === "add" && (
          <AddProject
            setProjects={setProjects}
            setRightSidePage={setRightSidePage}
            _idRef={_idRef}
          />
        )}
        {rightSidePage === "view" && (
          <ViewProject
            addTask={addTask}
            clearTask={clearTask}
            deleteProject={deleteProject}
            currProjectId={currProjectId}
            projects={projects}
          />
        )}
      </div>
    </main>
  );
};

export default App;
