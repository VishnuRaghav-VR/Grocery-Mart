import "./Input.css";

const Input = ({
  width = "100%",
  height = "42px",
  className = "",
  style,
  ...inputProps
}) => (
  <input
    className={`input-component ${className}`.trim()}
    style={{ ...style, width, height }}
    {...inputProps}
  />
);

export default Input;
