import React from 'react'

function Search({ handleSearch, searchInp }) {
    return (
        <div className="w-full max-w-md">
            <div className="join w-full">

                <input
                    type="text"
                    value={searchInp}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="Search products..."
                    className="input input-bordered join-item w-full"
                />

                <button className="btn btn-neutral join-item">
                   Search
                </button>

            </div>
        </div>
    )
}

export default Search;