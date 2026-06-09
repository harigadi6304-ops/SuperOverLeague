import React from "react";

const SuperOverLeague: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-20 box-border bg-[#0f172a] gap-6">
      <h1 className="text-[#f8fafc] text-5xl font-semibold font-[Roboto]">
        Super Over League
      </h1>
      <div className="flex flex-row">
        <img
          src="https://assets.ccbp.in/frontend/react-js/rcb-img.png"
          alt="rcb_img"
        />
        <img
          src="https://assets.ccbp.in/frontend/react-js/csk-img.png"
          alt="csk_img"
        />
      </div>
    </div>
  );
};

export default SuperOverLeague;
