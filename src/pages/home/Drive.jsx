import { Sec, Goals } from "../../components/Bits.jsx";
import { passion } from "../../data.js";

export default function Drive() {
  return (
    <Sec title="What drives me" say="This is where I'm trying to get to." className="drive"><p className="big">{passion}</p><Goals /></Sec>
  );
}
