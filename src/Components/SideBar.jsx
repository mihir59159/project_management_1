import { FaPlus } from "react-icons/fa6";

const SideBar = ({ setRightSidePage, projects, setCurrProjectId }) => {
  
  const projectHandler = (currProject) => {
    setCurrProjectId(currProject._id);
    setRightSidePage("view");
  };

  return (
    <aside className="w-100 bg-stone-950 mt-10 text-white rounded-tr-3xl p-5">
      <h2
        onClick={() => setRightSidePage("create")}
        className="font-bold text-2xl pt-10 cursor-pointer"
      >
        YOUR PROJECTS
      </h2>
      <div
        onClick={() => setRightSidePage("add")}
        className="flex bg-gray-500/30 w-fit px-4 py-3 gap-2 rounded-xl cursor-pointer mt-5 items-center"
      >
        <span>
          <FaPlus />
        </span>
        <p>Add Project</p>
      </div>
      <div className="mt-5">
        {projects.map((project, id) => {
          return (
            <div
              key={id}
              onClick={() => projectHandler(project)}
              className="bg-stone-800 w-full mt-2 py-2 px-3 cursor-pointer"
            >
              {project.title}
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default SideBar;
