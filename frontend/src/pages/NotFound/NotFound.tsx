import Header from "@/components/Header/Header";
import "./NotFound.scss";
import Button from "@/components/Button/Button";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col md:flex-row gap-10 md:justify-center pt-24 items-center md:items-start relative">
      <div className="flex flex-col flex-wrap flex-shrink-0 w-72 h-auto num-container justify-center p-2 rounded-xl">
        <div className="flex items-center justify-start">
          <h1 className="w-20 h-20 text-center rounded-lg">4</h1>
        </div>
        <div className="flex items-center justify-center">
          <h1 className="w-20 h-20 text-center rounded-lg">0</h1>
        </div>
        <div className="flex items-center justify-end">
          <h1 className="w-20 h-20 text-center rounded-lg">4</h1>
        </div>
      </div>
      <div className="flex flex-col justify-between items-start gap-12">
        <Header
          title="Ooooops!!"
          subtitle="Some went wrong"
          text="The page you are looking for is not available"
          textCentered={false}
        />
        <div className="flex gap-4 items-center">
          <Button style="white" className="py-2.5" action={() => navigate(-1)}>
            Go Back
          </Button>
          <h3 className="text-text-2!">/</h3>
          <Button
            style="white"
            className="py-2.5"
            action={() => navigate("/home")}
          >
            Go Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
