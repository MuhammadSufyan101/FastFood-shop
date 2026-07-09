function RatingFilter({ selectedRating, onChangeRating }) {

    const ratings = [5, 4, 3, 2, 1];

    return (
        <div>
            <h3 className="text-2xl font-semibold mb-2">
                Rating Filter
            </h3>

            {ratings.map((rating) => (
                <label 
                    key={rating}
                    className="flex items-center gap-2 mb-2 cursor-pointer"
                >
                    <input
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={selectedRating === rating}
                        onChange={() => onChangeRating(rating)}
                    />

                    <span>
                        ⭐ {rating} & Above
                    </span>
                </label>
            ))}

            <button
                onClick={() => onChangeRating(0)}
                className="text-red-500 mt-2"
            >
                Clear Rating
            </button>
        </div>
    )
}

export default RatingFilter;