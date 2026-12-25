function Header() {
  return (
    <div className="flex bg-[#000000] justify-around items-center w-full">
      <div className="flex items-center gap-7 p-4">
        <a href="/" className="text-white text-sm font-bold">Ստեղծել Ձեր խանութը</a>
        <a href="/nuynakanacum" className="text-white text-sm">Նույնականացում</a>
        <a className="text-white text-sm">List Առաքում</a>
        <div className="flex items-center gap-2">
          <p className="text-white text-sm">List Գովազդ</p>
          <span className="text-white bg-[#eb4034] text-xs font-medium rounded-md px-2 py-1">Նոր</span>
        </div>
      </div>
      <div className="flex items-center gap-7 bg-[#000000] p-4">
        <a href="/texekanq" className="text-white text-sm">
          Տեղեկանք
        </a>
        <p className="text-white text-sm">Հետադարձ կապ</p>
        <img
          className="w-6 h-4"
          src="https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Flag_of_Armenia.svg/1280px-Flag_of_Armenia.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"
          alt="AM"
        />
      </div>
    </div>
  );
}

export default Header;
    