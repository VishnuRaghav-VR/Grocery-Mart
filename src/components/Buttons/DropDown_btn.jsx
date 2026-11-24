import { useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { categories } from "./demo_ctg";


const DropDown_btn = () => {
  const [open, setopen] = useState(false);

  const btn_click = () => {
    setopen(!open);
  };



  return (
    <>
      <div
        style={{
          position: "relative",
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div>
          <RiArrowDropDownLine
            style={{
              position: "absolute",
              display: "flex",
              justifyContent: "center",
              color: "white",
            }}
            size={30}
          />
          <button
            style={{
              backgroundColor: "var(--primary)",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "var(--radius-xl)",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              padding: "10px 10px 10px 30px",

            }}
            onClick={btn_click}
            onMouseEnter = {(e)=>{
              setopen(true)
            }}
            // onMouseLeave = {(e)=>{
            //   setopen(false)
            // }}
          >
            All Categories
          </button>
        </div>

        {open && (
          <div
            style={{
              position: "absolute",
              top: "55px",
              left: "-5px",
              width: "max-content",
              display: "grid",
              gridTemplateColumns: "repeat(5, max-content)",
              gap: "20px",
              alignItems: "center",
              backgroundColor: "#ffffff",
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.12)",
              border: "1px solid #eeeeee",
              borderRadius: "15px",
              padding: "15px",
              zIndex: 1000,
            }}

            onMouseLeave={(e)=>{
              setopen(false)
            }}
          >
            {categories.map((item, index) => (
              <p
                style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  backgroundColor: "white",
                  borderRadius: "10px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#e5e2e2";
                  e.currentTarget.style.color = "#08cc50";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "white";
                  e.currentTarget.style.color = "black";
                }}

                key={index}
              >
                {item}
              </p>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default DropDown_btn;
