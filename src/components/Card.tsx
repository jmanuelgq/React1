import type { User } from "../data";

type CardProps = Omit<User,"username">;

function Card({name, position,}:CardProps) {
  return (
    <li className="card">
      <h2>{name}</h2>
      <p>{position}</p>
    </li>
  );
};

export default Card;