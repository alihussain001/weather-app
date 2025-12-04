import DropdownButton from "./UI/dropdownBtn";

function Header(){
    return( 
        <div className="flex flex-row justify-between items-center mx-11 mt-4 p-4">
            <div className="text-orange-500 text-2xl">WEATHER APP</div>
            <DropdownButton/>
        </div>
    );
}

export default Header;