import { filterOptions } from "@/config";
import { Fragment } from "react";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";

function ProductFilter({ filters, handleFilter }) {
    const filterKeys = Object.keys(filterOptions);

    return (
        <div className="bg-background rounded-lg border shadow-sm">
            <div className="p-4 border-b">
                <h2 className="text-base sm:text-lg font-extrabold">Filters</h2>
            </div>
            <div className="p-4 space-y-4">
                {filterKeys.map((keyItem, index) => (
                    <Fragment key={keyItem}>
                        <div>
                            <h3 className="text-sm sm:text-base font-bold capitalize">{keyItem}</h3>
                            <div className="grid gap-2.5 mt-2.5">
                                {filterOptions[keyItem].map((option) => (
                                    <label
                                        key={option.id}
                                        className="flex items-center gap-2.5 text-sm font-medium cursor-pointer select-none py-0.5"
                                    >
                                        <Checkbox
                                            checked={
                                                Boolean(
                                                    filters &&
                                                        Object.keys(filters).length > 0 &&
                                                        filters[keyItem] &&
                                                        filters[keyItem].indexOf(option.id) > -1
                                                )
                                            }
                                            onCheckedChange={() => {
                                                handleFilter(keyItem, option.id);
                                            }}
                                        />
                                        <span>{option.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        {index < filterKeys.length - 1 ? <Separator /> : null}
                    </Fragment>
                ))}
            </div>
        </div>
    );
}

export default ProductFilter;