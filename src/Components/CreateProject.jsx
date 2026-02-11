import React from "react";

const CreateProject = ({setRightSidePage}) => {
   
  return (
     <div className="mt-20 max-w-200 text-center mx-auto py-20">
      <img
       src={'https://img.freepik.com/free-photo/pnga-stack-books-isolated-white-background_185193-164139.jpg?semt=ais_hybrid&w=740&q=80'} alt="" 
       className="w-40 mx-auto mb-5"
       />
        <h1 className="text-stone-600 text-3xl font-bold">No Project Selected</h1>
        <p className="text-gray-400 my-5 font-medium text-xl">Select a project or get started with a new one</p>
        <button onClick={()=>setRightSidePage("add")} className="bg-stone-700 text-gray-200 px-4 mt-5 cursor-pointer rounded-md py-2">Create New project</button>
     </div>
  );
};

export default CreateProject;
