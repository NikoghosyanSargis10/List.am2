function NuynakanacmanInputner() {
  return (
    <>
      <h1 className="text-2xl font-bold text-center mt-10 mb-6">List.am Մուտք</h1>

      <div className="w-96 mx-auto">
        <input
          type="text"
          placeholder="Հեռախոս կամ էլ․փոստ"
          className="w-full border border-gray-400 rounded p-3 mb-3"
        />

        <div className="bg-gray-100 rounded p-3 flex justify-between items-center mb-4">
          <input type="password" placeholder="Գաղտնաբառ" />
        </div>

        <button className="w-full bg-blue-600 text-white font-bold p-3 rounded">
          Մուտք{' '}
        </button>
      </div>
    </>
  );
}

export default NuynakanacmanInputner;
