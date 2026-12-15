function SelectBox({ options, getValue, className, defaultValue }) {
    return (
        <select
            onChange={(e) => getValue(e.target.value)}
            className={className}
            value={defaultValue}
        >
            {options.map((item) => (
                <option key={item.value} value={item.value}>
                    {item.label}
                </option>
            ))}
        </select>
    );
}

export default SelectBox;
