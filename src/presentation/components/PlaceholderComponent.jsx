import React from "react";

function PlaceholderComponent({title}) {
  return (
    <div className="flex items-center justify-center min-h-screen ">
      <h1 className="text-3xl font-bold underline dark:text-white">This is the {title} page</h1>

    </div>
  );
}

export default PlaceholderComponent;