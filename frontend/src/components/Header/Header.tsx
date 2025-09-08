import "./Header.scss";

interface HeaderProps {
  title: string;
  subtitle: string;
  searchBar: boolean;
}

const Header = ({ title, subtitle, searchBar }: HeaderProps) => {
  return (
    <div className="header">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {searchBar && <input type="text" />}
    </div>
  );
};

export default Header;
