import Header from "@/components/Header/Header";
import "./NotFound.scss";

const NotFound = () => {
  return (
    <div className="flex flex-col  items-center md:items-start md:flex-row gap-10 justify-center py-36">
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
      <Header
        title="Ooooops!!"
        subtitle="Some went wrong"
        text="The page you are looking for is not available"
        textCentered={false}
      />
    </div>
  );
};

export default NotFound;
