import { Link } from "react-router";

const LinkBtn = ({path, linkText}) => {
    return ( 
        <Link to={path} className="hidden md:block text-preset-5 text-neurtral-0 rounded-[10px] py-3 px-4 bg-neutral-900 w-fit">{ linkText }</Link>
     );
}
 
export default LinkBtn;