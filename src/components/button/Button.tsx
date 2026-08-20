import type { ButtonProps } from "./types";

const Button: React.FC<ButtonProps> = ({ type = 'quiet', text, onClick= () => {} }) => {
    return <button className={`button button--${type}`} onClick={onClick}>{text}</button>;
};

export default Button;