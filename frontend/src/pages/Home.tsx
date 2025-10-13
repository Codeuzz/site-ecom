import Button from "@/components/Button/Button";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-20 items-center py-20 px-5">
      <h1 className="font-extrabold italic">Shopy Ecom, Welcome !</h1>
      <Button
        style="purple"
        action={() => navigate("/store/all")}
        className="py-4 px-4 text-xl! font-extrabold! italic rounded-xl"
      >
        Browse products
      </Button>
    </div>
  );
};

export default HomePage;
