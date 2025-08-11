import React from "react";
import withContext from "../withContext";

const About = props => {
  console.log(props);

  return(
    <div>
      <h2>ABOUT</h2>
    </div>
  )
}
export default withContext(About);