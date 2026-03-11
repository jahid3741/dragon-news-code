import React from "react";
import school from "../../assets/class.png"
import swimming from "../../assets/swimming.png"
import playground from "../../assets/playground.png"
import bg from "../../assets/bg.png"
const Qzone = () => {

  return <div>
    <h1 className="font-bold mb-5 ml-5">Q Zone</h1>
<div  className="bg-base-200"> 
  <img className="w-full" src={swimming} alt="Swimming" />
<img className="w-full" src={school} alt="School" />
<img className="w-full" src={playground} alt="Playground" />
</div>
<span className="block mt-5">
  <img className="w-full" src={bg} alt="Background" />
</span>


  </div>;
};

export default Qzone;
