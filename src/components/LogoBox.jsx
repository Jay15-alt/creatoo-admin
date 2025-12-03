import { Link } from 'react-router-dom';
import logo from '@/assets/images/creatoo-logo.png';
import logoSm from '@/assets/images/creatoo-logo.png';
import logoDark from '@/assets/images/creatoo-logo.png';

const LogoBox = () => {
  return (
    <>
      <Link to="/" className="logo logo-light">
        <span className="logo-lg">
          <img
            src={logo}
            className="w-50 h-auto" // Adjust width, height auto to maintain aspect ratio
            alt="logo"
          />
        </span>
        <span className="logo-sm">
          <img
            src={logoSm}
            className="w-100 h-auto" // Adjust width, height auto to maintain aspect ratio
            alt="small logo"
          />
        </span>
      </Link>
      <Link to="/" className="logo logo-dark">
        <span className="logo-lg">
          <img
            src={logoDark}
            className="w-50 h-auto" // Adjust width, height auto to maintain aspect ratio
            alt="dark logo"
          />
        </span>
        <span className="logo-sm">
          <img
            src={logoSm}
            className="w-25 h-auto" // Adjust width, height auto to maintain aspect ratio
            alt="small logo"
          />
        </span>
      </Link>
    </>
  );
};

export default LogoBox;
