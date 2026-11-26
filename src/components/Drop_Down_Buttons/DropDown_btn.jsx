import { memo, useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { dropdownCategories } from "../../data/data";
import "../Navbar/Navbar.css";

const DropDown_btn = () => {
  const [ctgopen, setctgopen] = useState(false);

  const btn_click = () => {
    setctgopen((currentctgopen) => !currentctgopen);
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
        <div className="drop_down_div">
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
              border: "none",
              borderRadius: "var(--radius-xl)",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              padding: "10px 10px 10px 30px",
            }}
            onClick={btn_click}
            onMouseEnter={() => {
              setctgopen(true);
            }}
          >
            All Categories
          </button>
        </div>

        {ctgopen && (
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
            onMouseLeave={() => {
              setctgopen(false);
            }}
          >
            {dropdownCategories.map((item) => (
              <button style={{ backgroundColor: "transparent", border: "none" }} key={item}>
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
                  key={item}
                >
                  {item}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

const MemoizedDropDownButton = memo(DropDown_btn);

export default MemoizedDropDownButton;
