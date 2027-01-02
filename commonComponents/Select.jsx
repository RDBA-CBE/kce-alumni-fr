import React from "react";
import Select from "react-select";

const CustomSelect = (props) => {
  const {
    borderRadius,
    disabled,
    options,
    value,
    onChange,
    placeholder = "Select...",
    title,
    isSearchable = true,
    className,
    error,
    isMulti,
    required,
    loadMore,
    menuOpen,
    menuPosition = "fixed",
    menuPlacement = "auto",
    menuPortalTarget,
    maxMenuHeight = 250,
    menuShouldBlockScroll = false,
    othersValue,
    onOthersChange,
    othersError,
    othersPlaceholder = "Please specify...",
  } = props;

  const isOthersOption = (option) =>
    typeof option?.label === "string" &&
    ["other", "others"].includes(option.label.trim().toLowerCase());
  const isOthersSelected = Array.isArray(value)
    ? value.some(isOthersOption)
    : isOthersOption(value);

  const portalTarget =
    menuPortalTarget !== undefined
      ? menuPortalTarget
      : typeof document !== "undefined"
        ? document.body
        : null;
  const loadMoreInProgress = React.useRef(false);
  const handleLoadMore = async () => {
    if (!loadMore || loadMoreInProgress.current) return;
    loadMoreInProgress.current = true;
    try {
      await loadMore();
    } finally {
      loadMoreInProgress.current = false;
    }
  };
  const selectOptions = (() => {
    const opts = loadMore && Array.isArray(options)
      ? Array.from(new Map(options.map((option) => [option.value, option])).values())
      : (options || []);
    const others = opts.filter(isOthersOption);
    const rest = opts.filter((option) => !isOthersOption(option));
    return [...rest, ...others];
  })();
  const customStyles = {
    control: (provided) => ({
      ...provided,
      borderRadius: borderRadius ? borderRadius : "0px",
      padding: "2px 10px",
      fontSize: "16px",
      fontWeight: "400",
      minHeight: "40px",
      height: isMulti ? "auto" : provided.height,
      alignItems: isMulti ? "flex-start" : provided.alignItems,
      backgroundColor: "#f4f7f7",
    }),
    valueContainer: (provided) => ({
      ...provided,
      flexWrap: "wrap",
    }),
    placeholder: (provided) => ({
      ...provided,
      color: "black",
      fontSize: "16px",
      fontWeight: "400",
      marginLeft: 2,
    }),
    singleValue: (provided) => ({
      ...provided,
      marginLeft: 2,
    }),
    input: (provided) => ({
      ...provided,
      margin: 0,
      padding: 0,
      height: "auto",
      border: 0,
      boxShadow: "none",
      background: "transparent",
    }),
    menuPortal: (base) => ({ ...base, zIndex: 9999 }),
    menu: (base) => ({ ...base, zIndex: 9999 }),
  };
  return (
    <div className={`w-full ${className}`}>
      {title && (
        <label className="block text-sm font-bold">
          {title} {required && <span style={{ color: "red" }}>*</span>}
        </label>
      )}
      <div>
        <Select
          isDisabled={disabled}
          placeholder={placeholder}
          options={selectOptions}
          value={value}
          onChange={onChange}
          isSearchable={isSearchable}
          isMulti={isMulti}
          isClearable={true}
          menuPlacement={menuPlacement}
          menuPosition={menuPosition}
          menuPortalTarget={portalTarget}
          maxMenuHeight={maxMenuHeight}
          menuShouldBlockScroll={menuShouldBlockScroll}
          styles={customStyles}
          onMenuOpen={() => menuOpen && menuOpen(true)}
          onMenuClose={() => menuOpen && menuOpen(false)}
          className={`react-select ${className} ${error ? "border-red-500" : ""} ${isMulti ? "is-multi" : ""}`}
          onMenuScrollToBottom={handleLoadMore}
        />
        {error && (
          <p
            className="sub text-danger"
            style={{ color: "red", paddingTop: "3px", fontSize: "15px" }}
          >
            {error}
          </p>
        )}
        {isOthersSelected && onOthersChange && (
          <div style={{ marginTop: '8px' }}>
            <input
              type="text"
              value={othersValue || ''}
              onChange={(e) => onOthersChange(e.target.value)}
              placeholder={othersPlaceholder}
              style={{
                width: '100%',
                border: othersError ? '1px solid red' : '1px solid #e6e3f1',
                borderRadius: '4px',
                padding: '10px 14px',
                fontSize: '16px',
                outline: 'none',
              }}
            />
            {othersError && (
              <p
                className="sub text-danger"
                style={{ color: "red", paddingTop: "3px", fontSize: "15px" }}
              >
                {othersError}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomSelect;
