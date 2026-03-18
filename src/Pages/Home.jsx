import Information from "../Components/Information";
import Inicio from "../Components/Inicio";

export default function Home() {
  return (
    <div style={{ margin: 0, padding: 0, backgroundColor: "#060608" }}>
      <Inicio />
      <Information />
    </div>
  );
}